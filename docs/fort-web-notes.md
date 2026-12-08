# Notes for adding the game to the website

These notes are for whoever adds the game to the Astro site on GitHub Pages.

## What you get

| Path | What it is |
|---|---|
| `~/Documents/fort_web_build/` | The finished Unity Web build. Copy this folder into the site. |
| `~/Documents/fort_web_handoff/README.md` | Page content in English: about the game, controls, ammo, the physics behind it, credits. Plain Markdown, no styling. |
| `~/Documents/proiect_unity_web/` | The Unity project the build comes from. A copy of the local one, overwritten by `tools/publish-game.sh`: never edit it by hand. |
| `~/Documents/proiect_unity/` | The local version, where every change is made and tested first. Same code; Unity shows Romanian on the computer and English on the web. |

## The build

- Unity 6 (6000.6.10f1), WebGL 2. It was tested on a local server and runs with no console errors.
- About 52 MB in total:

  | File | Size |
  |---|---|
  | `Build/fort_web_build.data.unityweb` | 49 MB |
  | `Build/fort_web_build.wasm.unityweb` | 5.9 MB |
  | `Build/fort_web_build.framework.js.unityweb` | small |
  | `Build/fort_web_build.loader.js` | small |
  | `index.html` and `TemplateData/` | small |

- The files are Gzip-compressed with **Decompression Fallback** on. The loader decompresses them in JavaScript, so no special server headers are needed. That is why it works on GitHub Pages. Don't rename the `.unityweb` files, and don't let any tool recompress or "optimize" them.
- All paths in `index.html` are relative (`Build/...`), so the folder works under any URL path.
- After the first visit the browser caches the data, so later visits load fast.

## Putting it in Astro

1. Copy the whole folder to `public/fort/`, or any name you like. Astro copies `public/` to the site unchanged.
2. The game is then at `/fort/index.html`. If the site is a project page with a base path (`user.github.io/repo/`), build links with `import.meta.env.BASE_URL`.
3. For a page in the site's own style, embed it with an iframe:
   ```html
   <iframe src="/fort/index.html" title="The Fort in the Strait"
           allow="fullscreen; autoplay" style="border:0; width:100%; aspect-ratio:16/9"></iframe>
   ```
4. The README goes in the submenu as a normal page, not inside `public/fort/`. Its tables need table styling. The two formulas are plain Unicode text, so they render without KaTeX/MathJax, but you can convert them if the site already has math support.

## Things to watch out for

- **Fixed size.** Unity's default template draws a fixed 1280×720 canvas on desktop (see the end of `index.html`, where it sets `fullscreenContainer.style.width = "1280px"`). In a smaller iframe or window the edges get cut off, including part of the on-screen text. If the embed is smaller than that, make the page fill its window: set the container and canvas to `width:100%; height:100%` and remove the fixed pixel sizes. The game's on-screen display scales with the window height, so any 16:9 size works.
- **Git and file size.**
  - The 49 MB file is under GitHub's 100 MB limit but close to its 50 MB warning.
  - **Do not use Git LFS** for it: GitHub Pages does not serve LFS files.
  - Make sure `.gitignore` doesn't exclude `Build/` or `*.unityweb`.
- **Focus and sound.** The game only gets keyboard input after a click inside it, and browsers start the sound only after that click. Say "Click to play" somewhere near the embed.
- **Esc.** In the browser Esc just leaves full screen. The game's controls line on screen doesn't mention it.
- **Phones.** The game needs a mouse and keyboard. On mobile, Unity's template shows its own warning. Either hide the embed on small screens or add a short note that it's desktop only.
- **Performance.** It runs at Unity's "High" quality, with shadows, a lot of smoke and a big terrain. Fine on a normal laptop; older machines will be slower.
- **Page title.** `index.html` already uses "The Fort in the Strait" as its title and footer text. The footer bar (Unity logo, title, full-screen button) comes from Unity's default template, so restyle or hide it to match the site. Keep a way into full screen; `unityInstance.SetFullscreen(1)` is what the button calls.
- **Credits.** Keep the Credits section of the README on the site. CC0 doesn't require it, but it's the fair thing to do.

## Rebuilding later

`tools/publish-game.sh` does all of this in one command, starting from the local project (see the README). By hand:

The temporary build script was moved out of the project, to `~/Documents/proiect_unity_arhiva_dev/Editor_web/BuildWeb.cs`.

1. Put the script back as `~/Documents/proiect_unity_web/Assets/Editor/BuildWeb.cs`.
2. With Unity closed, run:
   ```bash
   /Applications/Unity/Hub/Editor/6000.6.10f1/Unity.app/Contents/MacOS/Unity -batchmode -quit -projectPath ~/Documents/proiect_unity_web -buildTarget WebGL -executeMethod BuildWeb.Run -logFile ~/Documents/webbuild.log
   ```
3. The new build lands in `~/Documents/fort_web_build/`. A full build takes a few minutes, and much longer the first time.
4. Remove the script from the project again.

The next build uses "The Fort in the Strait" as its name on its own, so you won't need to edit `index.html` for that again. The machine has 8 GB of memory, so don't build while the editor is open on another project.
