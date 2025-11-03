# PavanLearns

A minimal, Wikipedia-like personal knowledge site hosted on GitHub Pages. Left sidebar navigation is inspired by Oracle docs.

## Structure
- `index.html` — home/overview
- `pages/` — article pages (e.g., Java, Python)
- `content/toc.json` — sidebar topics and links
- `partials/` — shared header and footer
- `assets/` — CSS/JS and images

## Local preview
You can serve the site locally with Python:

```bash
cd pavanlearns
python3 -m http.server 8080
```

Then open http://localhost:8080 in your browser.

## Deploy to GitHub Pages
1. Create a GitHub repository (e.g., `pavanlearns`).
2. Push this folder to `main` branch.
3. In the repository Settings → Pages:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)`
4. Save; your site will be available at `https://<your-username>.github.io/pavanlearns/`.

No build step is required. The `.nojekyll` file disables Jekyll processing.

## Adding new pages
1. Create a new HTML page under `pages/...` (you can copy an existing page as a template).
2. Update `content/toc.json` to add the new page’s title and path.
3. Commit and push; the sidebar will render your new page automatically.

### Relative paths under project pages
Because the site is hosted under `/pavanlearns/`, nested pages set `window.__BASE_PATH` to reach shared assets and partials. For example:
- From `index.html`: `''` (root)
- From `pages/java/generics.html`: `'../../'`

The shared script `assets/js/main.js` uses this variable to load the sidebar and header/footer.

## Customize
- Edit typography and colors in `assets/css/style.css`.
- Replace `assets/img/logo.svg` with your own wordmark if you like.
- Update the footer repo link in `partials/footer.html`.
