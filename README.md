# Sivasankar Annamalai Sharavanan — Personal Website

A fast, responsive, multi-page personal academic website for a bioinformatics /
computational biology researcher. Pastel "lab notebook" design with hand-drawn
doodles, light **and** dark modes, and no build step or external dependencies
(just Google Fonts).

## Pages
| File | Page |
|------|------|
| `index.html` | Home |
| `about.html` | About |
| `projects.html` | Projects (filterable) |
| `publications.html` | Publications (filterable) |
| `bookshelf.html` | Books (reading list) |
| `skills.html` | Skills |
| `contact.html` | Contact |

Shared styles live in `assets/css/style.css` and shared behaviour (theme toggle,
mobile menu, doodles, filters) in `assets/js/main.js`.

## Preview locally
Just open `index.html` in any web browser. Everything — dark mode, the mobile
menu and the filters — works offline. (Keep the `assets/` folder next to the
HTML files; the pages load the stylesheet and script from it.)

## Publish free on GitHub Pages

1. **Create a GitHub account** at <https://github.com> if you don't have one.
2. **Create a new public repository** named exactly:
   ```
   SivasankarAnnamalaiSharavanan.github.io
   ```
   (Use your own GitHub username followed by `.github.io`. If your username is
   different, name the repo `<your-username>.github.io`.)
3. **Upload the files.** Either drag every file and the `assets` folder into the
   repository's web uploader, or push from your computer:
   ```bash
   git init
   git add .
   git commit -m "Add personal website"
   git branch -M main
   git remote add origin https://github.com/SivasankarAnnamalaiSharavanan/SivasankarAnnamalaiSharavanan.github.io.git
   git push -u origin main
   ```
4. **Turn on Pages.** In the repository go to **Settings → Pages**. Under
   *Build and deployment* choose **Deploy from a branch**, select **`main`** and
   **`/ (root)`**, then **Save**.
5. **Visit your site.** After a minute or two it will be live at:
   ```
   https://SivasankarAnnamalaiSharavanan.github.io
   ```
   HTTPS is included automatically and hosting is free.

> The repo name `<username>.github.io` gives you the clean root URL above. If you
> instead name the repo something else (e.g. `website`), the site will live at
> `https://<username>.github.io/website/` — the site still works either way.

## Editing content
- All text is plain HTML — open a page and edit between the tags.
- To add a **project**, copy an existing `<article class="proj card ...">` block
  in `projects.html` and change its text, tags and `data-type` (used by the
  filters: `genomics`, `singlecell`, `tooling`, `discovery`).
- To add a **publication**, copy an `<article class="pub card" data-type="...">`
  block in `publications.html` (`journal`, `abstract` or `talk`).
- Colours live as CSS variables at the top of `assets/css/style.css` (both the
  light `:root` and the dark `html[data-theme=dark]` blocks).

## Optional: custom domain
GitHub Pages lets you attach your own domain (e.g. `yourname.com`, ~$10/year from
a registrar) under **Settings → Pages → Custom domain**. The `.github.io` address
stays free.
