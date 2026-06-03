# Dev Portfolio — Upload-Ready Framework

A clean, organised, upload-ready version of the portfolio site.
No build tools or npm required — pure HTML, CSS, and JavaScript.

---

## 📁 File Structure

```
portfolio/
├── index.html          ← main page (edit content here)
├── css/
│   └── style.css       ← all styles & design tokens
├── js/
│   └── main.js         ← all interactions & animations
├── assets/             ← put your images here
│   ├── photo.jpg       ← your profile photo (optional)
│   └── og-image.png    ← social share preview image (optional)
└── README.md
```

---

## ✏️ Customisation Guide

### 1. Personal details  (`index.html`)
Search for these placeholders and replace them:

| Placeholder                         | What to change                    |
|-------------------------------------|-----------------------------------|
| `Anurag Roy`                        | Your full name                    |
| `A.R.`                              | Your initials (nav + footer logo) |
| `anuragroy80948@gmail.com`          | Your email address                |
| `yourhandle` in social hrefs        | Your LinkedIn / GitHub / Twitter  |
| `Indore, India`                     | Your city                         |

### 2. Colours & fonts  (`css/style.css` → `:root` block)
All design tokens are in the `:root` block at the top of `style.css`.
Change `--gold`, `--bg`, `--surface`, etc. to retheme the entire site instantly.

### 3. Stats bar numbers  (`index.html`)
```html
<div class="stat-num" data-target="6">0</div>
```
Change the `data-target` value. The JS counter will animate up to it.

### 4. Your photo
Replace the `<div class="initials">AR</div>` inside `.about-img-frame` with:
```html
<img src="assets/photo.jpg" alt="Your Name" />
```

### 5. Adding more projects
Duplicate any `.project-card` block inside `.projects-grid`.
For a **featured** (wide) card, add the `featured` class.

### 6. Adding more skills
Duplicate a `.skill-category` block inside `.skill-categories`.

### 7. Marquee items
Add/remove `<div class="marquee-item">…</div>` inside `.marquee-track`.
Keep an even number of items — the second half is the seamless-loop duplicate.

---

## 🚀 Deploying

### Option A — Vercel (recommended, free)
1. Push the `portfolio/` folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework preset: **Other** (no build command needed).
4. Deploy. Done.

### Option B — Netlify (free)
1. Drag-and-drop the `portfolio/` folder onto [netlify.com/drop](https://app.netlify.com/drop).
2. Your site is live instantly.

### Option C — GitHub Pages (free)
1. Push the folder contents to a repo named `yourusername.github.io`.
2. Go to **Settings → Pages** → source: `main` branch / root.
3. Visit `https://yourusername.github.io`.

### Option D — Any shared hosting (cPanel, etc.)
Upload all files via FTP to `public_html/`. Make sure `index.html` is at the root.

---

## 📋 SEO Checklist
- [ ] Update `<title>` tag in `index.html`
- [ ] Update `<meta name="description">` 
- [ ] Add `og:image` (1200 × 630 px) to `assets/` and uncomment the meta tag
- [ ] Add `og:url` with your live domain
- [ ] Add a `favicon.ico` to `assets/` and uncomment the link tag

---

## 🛠️ No Build Step Needed
The site uses Google Fonts via CDN and zero npm dependencies.
Open `index.html` directly in a browser to preview locally.
