# Cuddle Therapy

Static site hosted on GitHub Pages at **https://cuddles.justinalydia.com**.

---

## First-time deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/jjanczyszyn/cuddle-therapy.git
git push -u origin main
```

### 2. Enable GitHub Pages

Repo → **Settings** → **Pages**
- **Source:** Deploy from a branch
- **Branch:** `main` / `(root)` → Save
- **Custom domain:** `cuddles.justinalydia.com` → Save
- Tick **Enforce HTTPS** once the cert provisions (a few minutes up to an hour).

The `CNAME` file in this repo already declares the custom domain — GitHub will pick it up automatically.

### 3. Point DNS at GitHub

In whatever manages DNS for `justinalydia.com` (Cloudflare, Namecheap, Google Domains, etc.), add a **CNAME record**:

| Field | Value |
|---|---|
| Type | CNAME |
| Host / Name | `cuddles` |
| Target / Value | `jjanczyszyn.github.io` |
| TTL | Auto / default |

Cloudflare only: set the record to **DNS only** (gray cloud) until GitHub finishes issuing the TLS cert, then you can re-enable the proxy.

DNS typically propagates in 5–30 minutes.

---

## Updating the site

```bash
# edit files...
git add .
git commit -m "Update copy"
git push
```

GitHub Pages rebuilds automatically in ~30 seconds. No build step, no workflow file needed — it's a plain static site.

### With Claude Code

Open the repo in Claude Code and just describe what you want changed:

> "Update the hero copy to X and push to main."

It edits, commits, and pushes. Live at the custom domain within a minute.

---

## Gotchas

- **Case-sensitive paths.** `Image.png` ≠ `image.png` on Pages (but matches on macOS). Keep filenames lowercase to avoid surprises.
- **Root must contain `index.html`.** It does.
- **Use relative paths** in `<img>`, `<link>`, `<script>` — no absolute local paths.
- **Don't delete `CNAME`.** It keeps the custom domain bound to the repo.
- **First HTTPS cert** can take up to an hour. If "Enforce HTTPS" is greyed out, wait and refresh the Pages settings page.
