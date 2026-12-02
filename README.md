# Mikoo Saguindang — Portfolio

Static engineering portfolio, project showcase, printable resume, AEO discovery files, and interactive `>_ Ask` terminal built with plain HTML, CSS, and JavaScript.

## Pages & Key Files

- `index.html` — Interactive 9-slide portfolio showreel with keyboard, touch, mouse navigation, and `>_ Ask` terminal modal (`/`).
- `projects.html` — Pre-rendered filterable case-study archive with interactive lightbox and inline `>_ Ask` Q&A terminal.
- `resume.html` — Web resume with print stylesheet (`resume-print.css`) and linked ATS PDF (`Mikoo-Saguindang-Resume-Full-Stack-AI.pdf`).
- `ask-terminal.js` — Shared terminal engine (custom fastfetch resume boot, cyber-loader thinking sequence, typewriter streaming, underlined links).
- `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `images/og-card.png` — Answer Engine Optimization (AEO) and social metadata assets.

## Local Preview

```bash
python3 -m http.server 4175 --bind 127.0.0.1
```

*(Port `8080` is reserved by Infisical on `foundry`; use `4175` or another free port.)*

## Deployment (`foundry-cloud`)

- **Production host:** `https://mikoo.dev` (and `https://www.mikoo.dev`)
- **Runtime:** `nginx:alpine` behind a Cloudflare Tunnel on `foundry-cloud`, auto-synced every 2 minutes from `msaguindang/portfolio-v2` (`main`).
- **Response headers:** Managed in the `foundry-cloud` nginx configuration (not Cloudflare Pages `_headers`).

## Mobile & Browser Verification Checklist

Before pushing visual or interactive edits:

1. Test **both** toolbar-constrained mobile (`412×720`, e.g. Brave/Chrome with address + bottom bars) and fullscreen mobile (`412×915`), plus desktop (`1280×800`).
2. Assert `0px` horizontal overflow and identical `.stage-slot` height across Slides 1–7 (with Slide 8 and Slide 9 post-TV-off collapsing cleanly to `0`).
3. Assert `0` console warnings/errors—specifically verifying no `AudioContext` autoplay warning before user gesture.
4. Run `impeccable detect --json index.html projects.html resume.html` (`[]`) and `gitleaks detect --source . --no-git`.
