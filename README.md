# Qaiser Muhammad Abdur Rehman — Research & Software Portfolio

A polished, static academic and software portfolio for Qaiser Muhammad Abdur Rehman, a software engineering researcher working on edge computing, AI-driven orchestration, and 6G. No framework, no build step, no dependencies: just HTML, CSS, and vanilla JavaScript. Ready to deploy on GitHub Pages, Vercel, or any static host.

> The portfolio content is maintained in [`site-data.js`](site-data.js). The original academic profile, research topics, publications, software entries, and contact links have been carried into this template.

---

## Preview locally

**Easiest:** double-click `index.html` to open it in your browser.

**Better** (matches how a host serves the files, so the clipboard button and share previews behave normally):

```powershell
# from this folder
python -m http.server 4173
# then open http://localhost:4173
```

No `npm install`, no compile step. Edit a file, refresh the page.

---

## What's inside

| File | What it does |
| --- | --- |
| `index.html` | Page shell, SEO/social meta tags, fonts, and the containers the script fills in. |
| `site-data.js` | **All of your content.** The only file most people need to edit. |
| `app.js` | Renders the page from `site-data.js` and powers the interactions. |
| `styles.css` | All styling: colors, fonts, layout, responsive rules, and print styles. |
| `assets/favicon.svg` | Browser tab icon with a Q mark. |
| `assets/og-image.png` | 1200 × 630 social-sharing preview image for Qaiser Muhammad Abdur Rehman's research portfolio. |

### Features

- **Academic portfolio layout** — an opening profile, research areas, published papers, software projects, research approach, about section, and contact panel.
- **Distinctive design** — dark editorial sidebar on desktop that becomes a dark intro header plus sticky section nav on tablets and phones; warm paper-toned content area with serif display type.
- **Data-driven** — the profile, research, publications, projects, about, research approach, and contact sections render from `site-data.js`.
- **Research content** — research areas and publication records have dedicated sections while keeping the template's original editorial layout.
- **Reading progress bar** and scroll-spy navigation that highlights the section you're in.
- **Quick actions palette** — press `Ctrl + K` (`⌘K` on Mac) or click "Quick actions" to jump to a section, copy your email, open your mail app, or visit a social profile. Supports arrow keys, Enter, Home/End, Esc, and click-outside to close.
- **Copy email** button with a confirmation toast (and a fallback for older browsers).
- **Project cards** with CSS cover art in five themes, or your own screenshots; expandable "Project notes" built on `<details>` so they work without JavaScript.
- **Print-friendly** — printing from the browser (Ctrl/⌘ + P) produces a clean ink-friendly document without the sidebar, nav, or contact panel.
- **Responsive** from small phones (360 px) to wide desktops.
- **Motion-safe** — subtle scroll-reveal animations are disabled for people who prefer reduced motion.
- **Accessible** — skip link, keyboard-friendly controls, visible focus rings, semantic headings, and screen-reader labels.

---

## Make it yours

### 1. Edit `site-data.js`

Open the file to update the portfolio content. It's plain JavaScript with fields grouped by section.

| Key | What it controls |
| --- | --- |
| `site` | Browser tab title and search/social description. |
| `profile` | Name, initials, eyebrow line, role, availability badge, short bio, email, optional phone, location, social links, photo, "last updated" date. |
| `home` | Opening statement, summary paragraph, "Currently" card, and quick stats. |
| `research` | Research statement and research areas. |
| `publications` | Published papers, metadata, links, and publication note. |
| `projects` | Completed projects, most recent / most impressive first: title, category, year, cover theme or image, blurb, outcome metric, tags, project notes, links. |
| `projectSection` | Projects heading, introduction, and research-in-progress note. |
| `about` | Section headline, lede, bio paragraphs, "At a glance" card, and the "Off the clock" strip. |
| `approach` | Research principles and explanations. |
| `skillGroups` | Toolkit cards: title, icon, list of skills. |
| `contact` | Headline, text, and profile note for the closing contact panel. |

**Formatting tips**

- Wrap words in `*single asterisks*` for *italic* and `**double asterisks**` for **bold** (works in the bio, statements, summary, project blurbs, project notes, bio paragraphs, interests, and contact panel).
- Optional fields can be left as `""` or as an empty array `[]` — the related element is simply left out. For example, set `profile.availability` to `""` to hide the status badge, or set `profile.initials` to `""` to derive it from your name.

### 2. Optional extras

These are optional. Add them by filling in the related field:

- **Profile photo** — put an image in `assets/` (e.g. `assets/portrait.jpg`) and set `profile.photo`. It replaces the initials in the sidebar, mobile nav, and brand mark. A square image at 256 px or larger works best.
- **Phone number** — set `profile.phone` (e.g. `"+1 (555) 010-2026"`) to show it in the sidebar and print header.
- **Project screenshots** — set `project.image` (and optionally `project.imageAlt`) to replace the generated cover art with a picture. Good screenshots are around 1200 × 750 (16:10).
- **Project links** — add items to `project.links`, e.g. `[{ "label": "Live site", "url": "https://example.com" }]`. Links open in a new tab.
- **More (or fewer) projects** — add or remove objects in `projects`. The stat in `home.stats` is written by hand, so update "Completed projects" there to match.
- **Cover art themes** — set `project.theme` to `"ember"`, `"cobalt"`, `"moss"`, `"plum"`, or `"sand"`.
- **Toolkit icons** — set `group.icon` to `"compass"`, `"pen"`, `"code"`, `"users"`, or `"spark"`.

### 3. Update portfolio entries

Research topics, publications, and software projects are separate entries in `site-data.js`. Update an entry there when its public details, status, or links change:

- Keep publication status and paper links accurate.
- Add software projects only when their descriptions and public links are ready.
- Keep the research-in-progress note aligned with what is publicly available.

### 4. Update the page metadata and sharing image

A few things aren't driven by `site-data.js` and need a manual touch-up:

- **`index.html` `<head>`** — update the `<title>`, description, author, and Open Graph / Twitter tags. `site.title` and `site.description` in `site-data.js` update the tab title and description at runtime, but link previews read the static tags in `index.html`.
- **`assets/og-image.png`** — the 1200 × 630 image shown when the link is shared.
- **`assets/favicon.svg`** — the Q mark shown in the browser tab.
- **`<noscript>` message** at the bottom of `index.html` — provides a GitHub contact link when JavaScript is disabled.
- **Once deployed**, change `og:image` and `twitter:image` in `index.html` from `assets/og-image.png` to the full URL of the deployed image (e.g. `https://your-domain.com/assets/og-image.png`). Some social platforms require an absolute URL.

### 5. Change colors and fonts (optional)

Everything visual is defined near the top of `styles.css` in the `:root { … }` block:

```css
--ink: #10141c;          /* dark sidebar / hero */
--paper: #f3eee5;        /* warm page background */
--card: #fbf8f2;         /* cards */
--accent: #ff6b3d;       /* orange accent */
--accent-strong: #b8411a;/* links, labels, focus ring */
--lime: #c8f169;         /* status dots */
```

Fonts are loaded from Google Fonts in `index.html` (Instrument Serif, DM Sans, JetBrains Mono). If you swap them, update the `--font-serif`, `--font-sans`, and `--font-mono` variables too. Without a network connection the site falls back to system fonts and still works fine.

---

## Printing

The site has no "Save as PDF" button. If a visitor prints the page (Ctrl/⌘ + P), the print stylesheet hides the sidebar, navigation, progress bar, and contact panel, swaps the decorative covers and dark cards for clean ink-friendly boxes, adds a compact name/role/contact header at the top, and lays the rest out as a tidy multi-page document. Project notes and project links are hidden when printing. Turn **Background graphics** on in the print dialog for the light gray fills; everything still reads fine without it.

---

## Deploy

The site is pure static files, so any static host works. Two easy options:

### GitHub Pages

1. Create a new repository on GitHub (public, unless you have a paid plan that supports private Pages).
2. From this folder:

   ```powershell
   git init
   git add .
   git commit -m "Initial personal website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then **Save**.
5. Your site appears at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

All asset paths are relative, so the site works from a repository subpath without changes. The empty `.nojekyll` file tells Pages to serve the files as-is. After the first deploy, update `og:image` / `twitter:image` in `index.html` to `https://<your-username>.github.io/<repo-name>/assets/og-image.png`.

### Vercel

**From the dashboard**

1. Push the project to GitHub (steps 1–2 above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. When asked for a framework, choose **Other**. Leave **Build Command** empty and set **Output Directory** to `.` (the project root).
4. Click **Deploy**. You'll get a URL like `https://<project-name>.vercel.app`.

**Or from the command line**

```powershell
npm install -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

No `vercel.json` is needed. After deploying, update `og:image` / `twitter:image` in `index.html` to `https://<your-project>.vercel.app/assets/og-image.png`.

### Custom domain

Add your domain in either host's settings, then use its full URL in the `og:image` / `twitter:image` tags.

---

## Good to know

- **Everything is public.** Don't put anything in `site-data.js` you wouldn't want indexed by search engines or seen in page source. The phone number is optional for that reason.
- **Links are sanitized.** Only `http(s):`, `mailto:`, `tel:`, anchors (`#…`), and local relative paths are rendered as links.
- **The email-copy button** uses the Clipboard API on secure origins (`https://`, `localhost`) and falls back to a legacy copy method otherwise. The confirmation toast is announced to screen readers.
- **Deep links work** — you can share `https://your-site/#projects`, `#about`, or `#contact` and the page opens on that section.
- **Browser support** — current versions of Chrome, Edge, Firefox, and Safari. JavaScript is required to render the page; a `<noscript>` message is shown otherwise.
- **No analytics, cookies, or tracking** are included.

---

## Content accuracy

No verified email address was included in the supplied content, so email actions are disabled. Set `profile.email` in `site-data.js` when a public contact address is ready. Publication and project status descriptions are intentionally limited to the information included in the portfolio content.
