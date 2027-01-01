# NEW YEAR ASCII WISH

A local, responsive canvas New Year greeting for Sourabh, Vishwa and Vardhman. The three supplied photos are combined into a single, uncropped group collage. The website renders the collage as colored text characters, with a countdown, fireworks, synthesized music and a typed letter.

## Run in VS Code

1. Extract the ZIP completely.
2. Open the NEW_YEAR_ASCII_WISH folder in VS Code (File > Open Folder).
3. Open index.html in your browser by double-clicking it. No installation or internet is required for the core experience.
4. Alternatively, in the VS Code terminal run `python -m http.server 8000` (Windows: `py -m http.server 8000`) and open http://localhost:8000.
5. Click **preview midnight**, wait for 3-2-1, then click **open the heart**. Click next once to finish the letter, again to continue. Replay restarts the experience. Sound is enabled on opening the heart and can be toggled.

The real countdown uses your computer's local time. If January 1, 2027 has already passed, use preview midnight to see the complete sequence.

## Change the photo and name

The included photo-data.js already contains the group image and name, so no extra setup is needed. To replace them, install Node.js and run this from the project folder:

```sh
node tools/embed-photo.js photos/group.jpg "Sourabh, Vishwa, Vardhman"
```

Use any JPG, PNG or WebP path. The tool writes photo-data.js with a base64 image, so the site also works by double-clicking index.html. Photos and photo-data.js are excluded from Git by .gitignore; keep them locally if you want the greeting to work. The three originals are in photos/.

## Controls and shortcuts

- Preview midnight: start the countdown immediately.
- Open the heart: reveal the greeting and start music.
- Next: finish typing or move to the finale.
- Tap the finale for fireworks; replay to return to the waiting scene.
- Enter or Space: advance the current scene (when not focused on a button).
- Add `?preview` to start the countdown, or `?scene=open`, `?scene=portrait`, `?scene=letter`, `?scene=finale` to jump to a scene.
- Change the name by regenerating photo-data.js with the tool.

## Files

- index.html, style.css, app.js: website.
- photo-data.js: embedded group collage and name.
- photos/: group collage and original photos.
- tools/embed-photo.js: optional Node.js photo embedding utility.

Dancing Script is requested from Google Fonts when online; offline, the browser uses local cursive fallbacks. All photos and music stay local. No photo upload or build step is needed.
