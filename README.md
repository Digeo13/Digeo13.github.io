# Digeo George — Portfolio (Brand Appart–style redesign)

Live for free, forever, at **digeo13.github.io** — GitHub Pages hosting
doesn't expire or cost anything as long as your GitHub account exists.

## What changed in this version

- Rebuilt around the structure of brandappart.com: a top "Featured Work"
  strip (3 big case cards), a numbered "What I do" services section, then
  a full scrollable case-study archive for every project — instead of the
  old print-plate collage grid.
- All 17 projects pulled directly from your **DG_Portfolio.pdf**, including
  two that weren't on the live site yet: **Paul's Creamery** and
  **La Bae Family Restaurant**.
- About section now uses your real bio, education (Diploma in Graphic
  Designing — VLE Alison Academy, Galway; BA Economics — Mar Ivanios
  College) and your actual portrait, all pulled from the PDF.
- Client marquee and client list now include all 15 clients from the PDF.
- Kept the red/black palette and registration-mark accents as a signature
  detail (in the eyebrow labels and crop-mark corners) without the
  misregistration effect on every thumbnail — cleaner, closer to the
  reference site's big, confident images.

## 1. Publish this layout

1. Go to `github.com/digeo13/digeo13.github.io`.
2. Upload these to the **root** of the repo (Add file → Upload files),
   overwriting the old versions:
   - `index.html`
   - `style.css`
   - `main.js`
   - `works.js`
3. Upload the whole **`assets/`** folder (drag the folder in, or upload
   `assets/digeo-portrait.png` and everything inside `assets/work/`
   keeping that same folder structure).
4. Commit. digeo13.github.io updates within a minute.

## 2. Add a new project in future

1. Upload your image to `assets/work/` in the repo.
2. Open `works.js`, copy one project block, paste it above the closing
   `];`, and edit `image`, `category`, `tag`, `title`, `desc`, `link`.
   Set `featured: true` only if you want it in the top 3-up strip
   (keep that to 3 items total for the layout to look right).
3. Commit. No rebuild step — the site reads the file directly.

## Files
- `preview.html` — self-contained preview for your own viewing. **Don't
  upload this one** — it's just index.html with everything inlined so it
  opens standalone.
- Everything else is what goes in the repo.
