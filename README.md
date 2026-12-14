# Kailash Subramaniyan — Professional Profile & Systems Portfolio

A shareable, NDA-safe personal profile and systems architecture portfolio designed for **company meetings**, **career mentorship**, and **job applications** (`UAV & Embedded Systems Software Developer`), paired with a **1-page print-to-PDF ATS resume**.

## Files Included

- [`index.html`](index.html) — Main shareable profile page (Hero snapshot, Collaboration & Role cards, 4 NDA-safe System Architecture diagrams, Career timeline, Skills stack, Contact section).
- [`styles.css`](styles.css) — Responsive Dark Aerospace + Light Executive theme styling.
- [`app.js`](app.js) — Theme toggle, domain filters, copy-email helper, and optional link config (`PROFILE_CONFIG`).
- [`resume.html`](resume.html) — Dedicated 1-page A4 print-to-PDF ATS resume.
- [`assets/avatar.svg`](assets/avatar.svg) — Clean geometric monogram avatar placeholder.

## Quick Customization Checklist

1. **Add your real headshot (recommended):**
   - Place a square photo at `assets/photo.jpg`.
   - In `index.html`, change `src="assets/avatar.svg"` to `src="assets/photo.jpg"`.
2. **Add a meeting booking link & GitHub URL:**
   - Create a free scheduling link on [Cal.com](https://cal.com) (e.g., `https://cal.com/kailash/20min`).
   - Open `app.js` and fill in `PROFILE_CONFIG.calLink` and `PROFILE_CONFIG.githubUrl`. Those buttons will automatically appear in the hero and contact sections.
3. **Export your 1-Page Resume PDF:**
   - Open `resume.html` in Chrome/Edge, click **Print / Save as 1-Page PDF**, set **Destination: Save as PDF**, **Paper size: A4**, and uncheck **Headers and footers**.

## Preview Locally

Run a static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Free Hosting Options (Takes ~5 Minutes)

- **GitHub Pages:** Push this folder to a public repo (e.g., `username.github.io`), then enable **Settings → Pages → Deploy from branch (`main`)**.
- **Cloudflare Pages / Netlify:** Drag-and-drop this folder or connect your GitHub repo for an instant HTTPS URL (e.g., `https://kailash-subramaniyan.pages.dev`).
