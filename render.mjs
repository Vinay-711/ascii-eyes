// Run from this directory with Node, Chrome and FFmpeg on macOS.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
const profile=mkdtempSync(tmpdir()+'/eyes-')
const encoder=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-vcodec','png','-i','-','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','14','-movflags','+faststart','../Peak-Engineering.mp4'],{stdio:['pipe','inherit','inherit']})
let frame=0,chrome
const server=createServer(async(req,res)=>{
  const path=req.url.split('?')[0]
  if(path==='/frame' && req.method==='POST'){
    const parts=[]
    for await(const part of req) parts.push(part)
    encoder.stdin.write(Buffer.concat(parts),()=>{
      res.end('ok')
      if(++frame%100===0)console.log(frame)
      if(frame===747)encoder.stdin.end()
    })
  }else if(['/','/frames.js','/eyes.js'].includes(path)){
    res.setHeader('Content-Type',path==='/'?'text/html':'text/javascript')
    res.end(readFileSync(path==='/'?'index.html':path.slice(1)))
  }else {res.writeHead(404);res.end()}
})
server.listen(0,'127.0.0.1',()=>{
 chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--no-first-run','--disable-background-networking','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/?render'],{stdio:'ignore'})
 chrome.on('exit',()=>{rmSync(profile,{recursive:true,force:true,maxRetries:3});if(frame<747)encoder.stdin.end()})
})
encoder.on('exit',code=>{server.close();chrome.kill();process.exitCode=code||Number(frame!==747)})
