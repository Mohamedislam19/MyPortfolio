# Mohamed Islam Sahli — Portfolio

A lightweight, static portfolio inspired by the layout and sections of the referenced site, adapted with Mohamed Islam Sahli's info (AI student, Data Scientist, Mobile Developer).

Reference inspiration: [mahdi-yahya-portfolio.vercel.app](https://mahdi-yahya-portfolio.vercel.app/)

## Quick start

- Open `index.html` directly in your browser, or
- Serve locally (optional) with any static server.

On Windows PowerShell (from this `portfolio` folder):

```powershell
# Option 1: Open file directly
start .\index.html

# Option 2: Simple static server via Python (if installed)
python -m http.server 8080
# Then visit http://localhost:8080
```

## Customize

- Name, roles, and about: edit `index.html` hero and about sections.
- Email: replace `mohamed.islam.sahli@example.com` in `index.html` (search for it).
- CV: update the `Download CV` link handler in `index.html` or `script.js`.
- Projects: update the project cards in `index.html` under the `#projects` section.
- Colors and theme: tweak CSS variables in `styles.css` `:root`.

## Structure

```
portfolio/
  index.html   # Markup with sections: Hero, About, Skills, Projects, Contact
  styles.css   # Modern dark style with accents and responsive layout
  script.js    # Theme toggle and small helpers
  README.md    # You are here
```

## Deploy

You can host on any static hosting (Vercel, Netlify, GitHub Pages). For Vercel:

1. Create a new project and import this folder.
2. Set Framework Preset: `Other` (static site).
3. Deploy.

---

Credits: Design and content structure inspired by the public portfolio linked above. This version is simplified and implemented as a static site.


