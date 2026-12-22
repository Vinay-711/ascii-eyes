# ASCII Eyes

**[Watch the live animation](https://vinay-711.github.io/ascii-eyes/)**

A project by [Vinay-711](https://github.com/Vinay-711).

Two eyes emerge from a field of punctuation. Over three seconds, the outlines fill with letters and symbols, then the gaze shifts in a continuous loop.

![ASCII portrait in the desktop player](preview.png)

## Touch controls

Tap **Pause** or **Play** to hold or resume the current frame. **Restart** replays the reveal. Rotate your phone to switch layouts without losing your place.

Tap **Fullscreen** to expand the player. If your browser restricts fullscreen, **Focus** hides the controls within the page. Tap the animation to hide or restore the controls. They also hide after a few seconds of playback in landscape or fullscreen.

## Play offline

Download the ZIP from the **Code** menu, extract it, and open **index.html** in Chrome. The demo includes the processed frames and runs without a server or package installation.

| Key | Action |
| --- | --- |
| Space | Pause or resume |
| R | Restart the reveal |
| F | Toggle fullscreen |
| V | Switch between landscape and vertical |
| C | Hide or show the editor background and window |

## How it works

The player samples a 240 × 76 brightness grid at 30 fps. During the reveal, it uses changes in brightness to choose the direction of each stroke. It measures how much of each character cell the font fills, then uses that measurement to match the portrait’s shading. The 657 moving frames repeat every 21.9 seconds.

## Render a video

With Node.js, FFmpeg and Google Chrome on macOS, run `node render.mjs` from the project directory. It starts a temporary local server and writes a silent 2160 × 3840 H.264 video to `../Peak-Engineering.mp4`, replacing any existing file at that path.

## Use another portrait

The original photo is excluded from the repository. To regenerate the demo, save your own 826 × 552 image as `portrait.png`. Adjust the eye centers and motion masks in `prepare.mjs` to fit your photo, then run `node prepare.mjs` with Node.js and FFmpeg. This replaces `frames.js`. The frame data contains a recognizable grayscale crop, so review it before sharing.
