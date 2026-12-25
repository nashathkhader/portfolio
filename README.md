# Portfolio site

Static site, no build step. Works on GitHub Pages for free.

## Preview locally
Open `index.html` in a browser. (If a browser blocks anything, run `python -m http.server` in this folder and visit http://localhost:8000.)

## Update content
Edit `assets/data.js` only. Add projects, case studies and writing samples there. Update the writing links in `writing` to the direct article URLs.

## Publish on GitHub Pages
1. Create a free GitHub account and a new public repository (e.g. `portfolio`).
2. Upload everything in this folder (drag and drop in the browser works).
3. Repo Settings > Pages > Source: "Deploy from a branch" > `main` / root > Save.
4. Your site appears at `https://USERNAME.github.io/portfolio/` after a minute.

Landing pages for applications:
- `/brand-marketing/` for brand and marketing roles
- `/ecommerce/` for ecommerce and digital trading roles
- `/digital-innovation/` for digital marketing and growth roles

Link straight to a case study with `/brand-marketing/#blacks-pinnacle`.

## Before sharing publicly
- Confirm the email and LinkedIn URL in `data.js` are the ones you want public.
- Remove anything confidential or unverified. Use approved public work only.
- Check you have permission to reference JD Group brands and projects.
