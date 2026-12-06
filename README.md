# Hermione Warr — personal site

Static personal academic site (HTML / CSS / JS). No build step.

## Run locally

```bash
python3 -m http.server 5173 --bind 127.0.0.1
```

Open http://127.0.0.1:5173

## Publications

- **Profile:** Google Scholar user `w0wB2AIAAAAJ`  
  https://scholar.google.com/citations?user=w0wB2AIAAAAJ&hl=en  
  Stored in `js/publications-data.js` (`GOOGLE_SCHOLAR_USER_ID` / `GOOGLE_SCHOLAR_PROFILE_URL`).
- **On-page list:** CV seed in `js/publications-data.js` (fallback).
- **Optional refresh:** copy `js/publications-scholar.example.json` → `js/publications-scholar.json` and fill from Scholar. The loader prefers that snapshot when present.
- **Why not live fetch?** Scholar has no public API, returns 403 to automated requests, and blocks browser fetch via CORS. No credentialed scrape is used.

## Portrait

Hero uses `assets/hermione-portrait.jpg` (relative path so GitHub Pages works under `/personal-website/`).
