# 77 — Whole Is Null.

A lightweight, responsive portfolio website for 77. Built with plain HTML, CSS and JavaScript. No framework, package install or build step is required. No RenderLeaf Studio media or branding assets are used.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server.

## Add your own logo and showreel

The header currently uses the text name `77` only. No logo image or favicon is configured. The hero media area is intentionally empty. Add your own logo and showreel when they are ready; do not reuse assets from RenderLeaf Studio.

## Add a project

All portfolio content lives in `src/projects.js`. To add a video:

1. Duplicate one object inside `window.PORTFOLIO_PROJECTS`.
2. Give it a unique `id`.
3. Set its `title`, `category`, `description`, `thumbnail` and `link`.
4. Set `embed` to a player URL when the platform supports embedding.
5. Set `shape` to `wide` for landscape work or `portrait` for vertical work.

Example:

```js
{
  id: "new-project",
  title: "New Project",
  category: "Brand Film",
  description: "A short description of the work.",
  thumbnail: "./public/projects/new-project.webp",
  shape: "wide",
  link: "https://www.youtube.com/watch?v=VIDEO_ID",
  embed: "https://www.youtube.com/embed/VIDEO_ID"
}
```

The category filter is generated from the `category` values in this file. A new category such as `Brand Film` appears automatically; you do not need to edit the HTML, CSS or application script.

## Media guidance

- Put thumbnail files in `public/projects/` and reference them with a relative path such as `./public/projects/project-name.webp`.
- YouTube embed: `https://www.youtube.com/embed/VIDEO_ID`.
- Google Drive embed: `https://drive.google.com/file/d/FILE_ID/preview`.
- Instagram embed: `https://www.instagram.com/reel/REEL_ID/embed/`. Instagram may restrict embeds for some visitors; keep the original post URL in `link` so the viewer can open it directly.
- Keep large video files on a video host. The hero showreel area is intentionally empty until you add your own showreel.

## Files

- `index.html`: page structure and content sections.
- `styles.css`: responsive monochrome design, gallery and glass dock.
- `src/projects.js`: editable portfolio catalogue.
- `src/app.js`: category rendering, project viewer and dock state.
- Your own logo and showreel can be added later; their slots are intentionally empty for now.

## Brand

- Name: 77
- Tagline: WHOLE IS NULL.
- Contact: 77.wholeisnull@gmail.com
- Typeface: Helvetica / system sans-serif stack.
