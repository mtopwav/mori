# Mori Tours Website

Tanzania safari and travel website built with React (Create React App).

**Production domain:** [https://mori.tours](https://mori.tours)

## Local development

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm install
npm run build
```

The optimized static site is output to the `build/` folder.

Preview the production build locally:

```bash
npm run preview
```

## Environment variables

Copy `.env.example` to `.env` before building if you use optional features:

```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `REACT_APP_GOOGLE_PLACE_ID` | No | Google Business Place ID for review links and live reviews |
| `REACT_APP_GOOGLE_MAPS_API_KEY` | No | Maps JavaScript API key (Places enabled) to load Google reviews on the home page |

## Deploy to mori.tours (LiteSpeed / cPanel)

The site is hosted on LiteSpeed. Point the domain at that host, then build and upload:

1. At the registrar for `mori.tours`, set an A record for `@` and `www` to the server IP (or a CNAME for `www` to `mori.tours`).
2. Run `npm run build` in this folder (`frontend/mori`).
3. Open cPanel File Manager or connect via FTP.
4. Upload **everything inside** `build/` to the domain web root (`public_html` or the `mori.tours` document root).
5. Confirm these files are in the root (not a subfolder):
   - `index.html`
   - `.htaccess`
   - `robots.txt`
   - `sitemap.xml`
   - `static/` folder
6. Enable SSL/HTTPS for `mori.tours` and `www.mori.tours` in your hosting panel.
7. Visit [https://mori.tours](https://mori.tours) — the home page should load.

The `.htaccess` file redirects `www.mori.tours` and `moritours.com` to `https://mori.tours` and forces HTTPS.

### Netlify

1. Connect this repository.
2. Set base directory to `frontend/mori` if deploying from the monorepo root.
3. Build command: `npm run build`
4. Publish directory: `build`
5. `netlify.toml` is already configured.

### Vercel

1. Import the project and set root to `frontend/mori`.
2. `vercel.json` is already configured.

## Before going live

- [ ] Add `REACT_APP_GOOGLE_PLACE_ID` and `REACT_APP_GOOGLE_MAPS_API_KEY` in production env for Google review links and live reviews
- [ ] Enable SSL/HTTPS on mori.tours
- [ ] Test contact links: WhatsApp, both emails in the footer
- [ ] Test hash routes: `https://mori.tours/#packages`, `#safaris`, etc.

## Project structure

```
src/
  config/       Site URL and contact constants
  components/   Header, footer, shared UI
  pages/        Home, packages, safaris, destinations
  data/         Locations, images, Google Business config
public/         Static assets, SEO files, hosting rules
build/          Production output (generated, do not edit)
```
