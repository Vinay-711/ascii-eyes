// Sample the supplied portrait directly into a looping ASCII luminance grid.
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const pixels=execFileSync('ffmpeg',['-v','error','-i','portrait.png','-vf','scale=826:552,format=gray','-f','rawvideo','-'])
const frames=Buffer.alloc(657*240*76)
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
function read(x,y){
  const i=Math.floor(y)*826+Math.floor(x), u=x%1,v=y%1
  return (pixels[i]*(1-u)+pixels[i+1]*u)*(1-v)+(pixels[i+826]*(1-u)+pixels[i+827]*u)*v
}
for(let f=0;f<657;f++){
  const t=f/657, a=2*Math.PI*t
  const drift=10*Math.sin(a)+3*Math.sin(3*a)
  const zoom=1-.036*(1-Math.cos(2*a))-.014*(1-Math.cos(a))
  const turn=(start,end)=>smooth((t-start)/.028)-smooth((t-end)/.032)
  const gaze=8*turn(.09,.21)-7*turn(.32,.44)+9*turn(.55,.71)-6*turn(.78,.9)
  for(let j=0;j<76;j++)for(let i=0;i<240;i++){
    const x=416+drift+(i-119.5)*3.25*zoom
    const y=289+5*Math.sin(2*a)+(j-37.5)*5.65*zoom
    // Feather the iris movement inside each lid, keeping the corners fixed.
    const dx=x-(x<440?209:671),dy=y-(x<440?310:280)
    const mask=smooth((87-Math.abs(dx))/32)*smooth((52-Math.abs(dy+.075*dx))/22)
    const sx=x-gaze*mask, sy=y-mask*1.6*Math.sin(4*a)
    let light=0
    for(let v=-2;v<=2;v+=2)for(let u=-1;u<=1;u++)light+=read(sx+u,sy+v)
    frames[(f*76+j)*240+i]=Math.round(light/9)
  }
}
// Local contrast at two scales, with bounded highlights.
const source=Buffer.from(frames)
for(let i=0;i<source.length;i++){
  const y=Math.floor(i/240)%76,x=i%240
  if(x<6||x>=234||y<4||y>=72)continue
  const mean=(u,v)=>(source[i-u]+source[i+u]+source[i-v*240]+source[i+v*240])/4
  const c=source[i]
  frames[i]=Math.min(255,Math.max(0,Math.round(c+.72*(c-mean(2,1))+.32*(c-mean(6,4)))))
}
writeFileSync('frames.js','const film=Uint8Array.from(atob("'+frames.toString('base64')+'"), c=>c.charCodeAt(0));')
