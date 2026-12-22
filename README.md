# HorizonsWeb

The CivHorizons homepage and wiki, built with [VitePress](https://vitepress.dev) and published to GitHub Pages.

## Running it

You need the Node version in `.node-version`.

```sh
npm ci
npm run dev      # live preview at http://localhost:5173
npm run build    # production build; fails on broken links
npm run preview  # serve the production build
```

## Layout

- `docs/index.md`: the homepage.
- `docs/privacy.md` and `docs/terms.md`: linked from the footer. Update the date in them with every change.
- `docs/wiki/`: the wiki, one Markdown file per page. Add new pages to `sidebar` in the config.
- `docs/public/`: images, served from the site's root. Item icons are copies from the
  [Horizons](https://github.com/CivHorizons/Horizons) repo, and the logo files are rendered from the branding folder.
- `docs/.vitepress/config.mts`: navigation, sidebar and site settings.
- `docs/.vitepress/disabled.ts`: wiki pages that aren't published yet. Remove one from the list to publish it.
- `docs/.vitepress/links.ts`: outside links. The Discord icon appears once `discord` is set.
- `docs/.vitepress/theme/`: colours and fonts.

Numbers and recipes in the wiki are written by hand from the mod's defaults. Update them when the mod changes.

## Publishing

Every push to `main` builds and publishes the site (`.github/workflows/pages.yml`). Pull requests are only built.

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.

The site then lives at `https://civhorizons.github.io/HorizonsWeb/`. To use a custom domain, set it on the same settings
page and run the workflow again. The build takes its URL from there, so nothing in this repo needs to change.
