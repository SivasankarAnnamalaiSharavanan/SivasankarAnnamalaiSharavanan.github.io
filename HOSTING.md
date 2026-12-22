# How to host & publish your website (free, with GitHub Pages)

This guide takes you from nothing installed to a live website at
`https://SivasankarAnnamalaiSharavanan.github.io`. It's free and includes HTTPS.

There are **three ways** to do it. Pick ONE:

- **Way A — GitHub Desktop (easiest, recommended):** a simple app, no command line.
- **Way B — Git command line:** what you asked about — install Git, connect your account, push.
- **Way C — No install at all:** drag-and-drop the files on the GitHub website.

All three end at the same place: **Part 4 — Turn on GitHub Pages.**

---

## Part 0 — Create your GitHub account & repository (everyone does this)

1. Go to <https://github.com> and **Sign up** (free). Your username matters: the site
   address will be `https://<your-username>.github.io`. These instructions assume your
   username is **`SivasankarAnnamalaiSharavanan`** — if it's different, use yours everywhere.
2. Once signed in, create a new repository:
   - Click the **+** (top-right) → **New repository**.
   - **Repository name:** `SivasankarAnnamalaiSharavanan.github.io`
     (your exact username + `.github.io` — this special name gives you the clean root URL).
   - Set it to **Public**.
   - Do **not** add a README, .gitignore or license (your ZIP already has files).
   - Click **Create repository**.

Keep this page open — you'll need it below.

First, **unzip** `SivasankarAnnamalaiSharavanan.github.io.zip` somewhere easy to find
(e.g. your Desktop). You should see `index.html`, the other pages, and the `assets` folder.

---

## Way A — GitHub Desktop (easiest, no command line)

1. **Download GitHub Desktop:** <https://desktop.github.com> — install and open it.
2. **Sign in:** File → Options (or GitHub Desktop → Settings on Mac) → Accounts →
   **Sign in to GitHub.com**. This is the "connect your account" step.
3. **Add your files as a repository:**
   - File → **Add local repository** → choose the unzipped folder.
   - It will say it's not a Git repository yet → click **create a repository** → **Create repository**.
4. **Publish:**
   - At the top, you'll see your changes. Type a summary like `Add website` → **Commit to main**.
   - Click **Publish repository** at the top.
   - **Uncheck "Keep this code private"**, make sure the name is
     `SivasankarAnnamalaiSharavanan.github.io`, and click **Publish repository**.
5. Done — your files are on GitHub. Go to **Part 4**.

> Later, to update the site: edit your files, open GitHub Desktop, write a short summary,
> **Commit to main**, then **Push origin**.

---

## Way B — Git command line (install Git + connect account + push)

### B1. Install Git

**Windows**
1. Download from <https://git-scm.com/download/win> (the download starts automatically).
2. Run the installer and click **Next** through all the defaults → **Install** → **Finish**.
3. Open the **Start menu** → type `Git Bash` → open it. Run `git --version` to confirm.

**macOS**
1. Open the **Terminal** app (Applications → Utilities → Terminal).
2. Type `git --version` and press Enter. If Git isn't installed, macOS pops up a prompt to
   install the Command Line Tools → click **Install**. (Or install from <https://git-scm.com/download/mac>.)
3. Run `git --version` again to confirm.

### B2. Tell Git who you are (one time)

In Git Bash (Windows) or Terminal (Mac), run these two commands (use your own name and the
email on your GitHub account):

```bash
git config --global user.name "Sivasankar Annamalai Sharavanan"
git config --global user.email "sivasankar0205@gmail.com"
```

### B3. Connect your GitHub account (authentication)

The easiest way is the GitHub CLI, which logs you in through your browser:

1. Install it from <https://cli.github.com> (Windows/Mac installers available).
2. Run:
   ```bash
   gh auth login
   ```
   Choose **GitHub.com** → **HTTPS** → **Login with a web browser**. Copy the one-time code,
   press Enter, sign in in the browser, and authorize. You're now connected.

> No `gh`? You can instead authenticate the first time you push: Git will open a browser
> window to sign in, or ask for a **Personal Access Token** (GitHub → Settings → Developer
> settings → Personal access tokens). GitHub Desktop (Way A) avoids this entirely.

### B4. Push your website

In the terminal, move into your unzipped folder. For example, if it's on your Desktop:

```bash
cd ~/Desktop/SivasankarAnnamalaiSharavanan.github.io
```
*(On Windows Git Bash, your Desktop is also `~/Desktop`. Type `cd ` then drag the folder onto
the window to fill in the path.)*

Then run these, one at a time:

```bash
git init
git add .
git commit -m "Add website"
git branch -M main
git remote add origin https://github.com/SivasankarAnnamalaiSharavanan/SivasankarAnnamalaiSharavanan.github.io.git
git push -u origin main
```

Your files are now on GitHub. Go to **Part 4**.

> Later, to update the site after editing files:
> ```bash
> git add .
> git commit -m "Update content"
> git push
> ```

---

## Way C — No install (drag-and-drop on the website)

1. On your new repository page, click **uploading an existing file**
   (or the **Add file** → **Upload files** button).
2. Open your unzipped folder, select **everything** — all the `.html` files, `README.md`,
   `.nojekyll`, **and the `assets` folder** — and drag them onto the GitHub page.
   - Tip: upload the *contents* of the folder, not the folder itself. The `assets` folder
     keeps its structure when you drag it in.
3. Scroll down, leave the commit message as-is, and click **Commit changes**.
4. Go to **Part 4**.

> Later, to update a page: open the file on GitHub, click the ✏️ pencil, edit, and
> **Commit changes** — or use **Add file → Upload files** to replace it.

---

## Part 4 — Turn on GitHub Pages (everyone does this)

1. On your repository, click **Settings** (top menu).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment**:
   - **Source:** choose **Deploy from a branch**.
   - **Branch:** choose **`main`** and **`/ (root)`**, then click **Save**.
4. Wait about 1–2 minutes (GitHub builds the site). Refresh the Pages settings page — a green
   banner will show your live URL:

   **https://SivasankarAnnamalaiSharavanan.github.io**

That's it — your website is live, free, and served over HTTPS. 🎉

---

## Troubleshooting

- **Page shows a 404 or is unstyled:** make sure `index.html` is in the **root** of the repo
  (not inside a sub-folder), and that the whole `assets` folder was uploaded.
- **"main" vs "master":** if Pages only offers `master`, pick that instead of `main`.
- **Changes don't appear:** GitHub Pages can take 1–2 minutes to rebuild; also try a hard
  refresh (Ctrl+F5 / Cmd+Shift+R) to clear your browser cache.
- **Want your own domain** (e.g. `yourname.com`, ~$10/year): Settings → Pages → Custom domain.
  The `.github.io` address always stays free.
```

---

## Part 5 — Make it discoverable on Google

Your site already includes `sitemap.xml`, `robots.txt`, and search-engine meta tags
(title, description, canonical URL, Open Graph, and a structured-data "Person" card).
To get it indexed so it appears when people search your name:

1. Go to **Google Search Console**: <https://search.google.com/search-console>.
2. Add a property → **URL prefix** → enter
   `https://sivasankarannamalaisharavanan.github.io/` → **Continue**.
3. **Verify ownership** using the **HTML tag** method: copy the `<meta name="google-site-verification" ...>`
   tag it gives you, paste it into the `<head>` of `index.html` (just below the `<title>`),
   commit and push, then click **Verify**.
4. In Search Console, open **Sitemaps**, enter `sitemap.xml`, and **Submit**.
5. Use **URL Inspection** on your homepage → **Request indexing**.

Indexing takes anywhere from a few days to a couple of weeks. Searching your exact,
unusual name (e.g. "Sivasankar Annamalai Sharavanan website") will then surface it.
To rank faster, link to the site from your **LinkedIn** and **GitHub profile** — those
backlinks tell Google the page matters.

> Note: GitHub Pages URLs are always lowercase, so your live address is
> `https://sivasankarannamalaisharavanan.github.io` even though the repo name keeps your
> username's capitalisation. Both forms open the same site.
