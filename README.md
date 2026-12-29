# Raymond Li portfolio

The finished site lives in `dist/`. Open `dist/index.html` locally to preview it. It uses plain HTML, CSS, and JavaScript; no build step or dependency installation is needed.

The current content comes from Raymond's updated resume. The only project post is Procrastination Deterrent, submitted to Devpost as Wet Reminder, with its YouTube demo embedded in the post.

For GitHub Pages, the included workflow deploys `dist/` whenever `main` is pushed. After the repository is connected, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Add photos later

1. Put optimized JPG, PNG, or WebP files in `dist/assets/`.
2. Edit `dist/data.js`:
   - Set `profilePhoto` to a path such as `assets/raymond.webp`.
   - Set a highlight's `coverImage` to its cover photo path. To use a photo on a highlight story slide, set that slide's `image` path.
   - Set a project slide's `image` path and update its `alt` text. A `videoId` slide embeds a YouTube video.
3. Keep `image: null` for any slide that should use the illustrated fallback.

Each project has a `slides` array and a `caption`. Add, remove, or reorder slides in `dist/data.js`; arrows, dots, and the slide count adjust automatically. Add a new project object to the `projects` array to add a grid post. The profile counts and project count update from the data.

The profile photo is blank until Raymond supplies one. The highlights still use their illustrated placeholders.
