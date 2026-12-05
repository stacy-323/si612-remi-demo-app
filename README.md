# REMI setup demo

A single-page interactive prototype of the REMI companion app setup flow. No build step, no dependencies.

Files: `index.html` (the app), `manifest.webmanifest` + `icons/` (install-as-app), `sw.js` (offline support).

## Put it on GitHub
1. Create a new repository (e.g. `remi-demo`) on github.com.
2. Upload everything in this folder to the repository root (drag and drop works: "Add file" > "Upload files").
3. Commit. `index.html` must sit at the top level of the repo.

## Option A: GitHub Pages (fewest steps)
1. Repo > Settings > Pages.
2. Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
3. After a minute your app is at `https://<your-username>.github.io/<repo-name>/`.

## Option B: Render.com
1. Dashboard > New > **Static Site**, then connect the GitHub repo.
2. Build command: leave empty. Publish directory: `.` (a single dot).
3. Create the site. You get a `https://<name>.onrender.com` link.

## On your phone
- Open the link once while online.
- iPhone (Safari): Share > Add to Home Screen. Android (Chrome): menu > Install app.
- Open it from the home screen to check it works in airplane mode. The first online visit saves the app and the Inter font; after that it works offline.

## Updating it
Edit `index.html`, commit. To force phones to drop their saved copy, change `remi-v1` to `remi-v2` in `sw.js`.

## Presenting tips
- Test the gestures on the real phone: hold the page dots, and hold-then-swipe-left on an item.
- Nothing is saved between visits. Every launch starts from the empty first-open screen (Reset demo link or the R key on desktop).
