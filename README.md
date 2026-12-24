# Qaiser — Personal Academic Portfolio

A responsive, single-page academic portfolio built with plain HTML, CSS, and JavaScript. No build step or backend is required.

The page uses an editorial portfolio layout: a dark profile and section-navigation rail on desktop, with a sticky horizontal section nav on smaller screens. The existing research, publication, project, profile, and contact content remains in `index.html`; the layout and colors are styled in `styles.css`.

## Run locally

1. Extract the ZIP.
2. Open the `academic_portfolio` folder in VS Code.
3. Open `index.html` in your browser. For a better local workflow, install the VS Code extension **Live Server**, right-click `index.html`, and choose **Open with Live Server**.

## Before publishing

Search `index.html` for `TODO` and `PLACEHOLDER`, then update:
- Your full public-facing name and preferred professional title.
- Institutional affiliation and education details.
- Email address (`YOUR.EMAIL@EXAMPLE.COM`).
- Google Scholar and ORCID links.
- CV link and verified publication / DOI URLs.
- Publication status and author information.
- Add a real portrait if you want one; the hero currently uses a CSS illustration and needs no image file.

The FedSemGNN GitHub URL is prefilled from the known public repository. Check all publication metadata and status labels before publishing. The site intentionally distinguishes published work from research in progress.

## Publish

This is a static site. You can deploy the folder with GitHub Pages, Netlify, Cloudflare Pages, or another static host. Upload the contents of this folder, not the ZIP itself, to the host's site root.

## Files

- `index.html` — page content and sections
- `styles.css` — design system, layout, responsive styles
- `script.js` — mobile navigation, current year, and scroll reveal effects

## Customization

Colors and fonts are defined at the top of `styles.css` in `:root`. Change the CSS variables there to re-theme the site.


## Updating the live GitHub Pages site

1. Extract this ZIP.
2. Open the `academic_portfolio` folder.
3. In your `qaisermuhammad.github.io` GitHub repository, choose **Add file → Upload files**.
4. Upload the updated `index.html`, `styles.css`, and `script.js` from this folder (and optionally `README.md`).
5. Commit the changes to `main`. GitHub Pages will redeploy automatically.

The layout update tightens the hero composition, centers the network illustration within its column, and reduces excess vertical spacing. Content-heavy sections remain naturally scrollable rather than being forcibly compressed into one screen.


## Additional portfolio entries

- Safi College of Medical Sciences: institutional website design and development, linked to https://scms.edu.pk/.
- GN-THERM: software, models, derived inputs, and experimental results hosted on Zenodo (https://zenodo.org/records/23537804; DOI: 10.5281/zenodo.23537804).


## Latest update: projects and researcher profiles

This version includes the SCMS institutional website and GN-THERM Zenodo artifact in the Projects section, and the supplied ORCID and Google Scholar profile links in Contact.

When updating GitHub Pages, upload **both `index.html` and `styles.css`** from this ZIP to the repository root and commit them to `main`. If the old version remains visible, hard-refresh the page (Ctrl+F5) or open it in a private/incognito window after the Pages deployment completes.


## Publication and project content

The Publications section lists exactly two published papers:
1. FedSemGNN — https://www.sciencedirect.com/science/article/abs/pii/S1389128626003270
2. On-policy planner priors — https://www.sciencedirect.com/science/article/abs/pii/S1389128626010078

Other manuscripts under review are intentionally excluded from the published-publications list.

The Projects section includes:
- FedSemGNN source repository: https://github.com/qaisermuhammad/fedsemgnn
- GN-THERM research artifact: https://zenodo.org/records/23537804
- Ijaz & Co Management System live demo: https://ims-qaiser.vercel.app/
- LedgerIQ / ACCA Hub admin portal: https://accahub.vercel.app/admin
- Safi College of Medical Sciences website: https://scms.edu.pk/

All listed software projects are presented as self-developed projects. The Ijaz & Co live demo is described only by what is visible on the public site; backend functionality has not been independently audited. The ACCA Hub link is explicitly identified as an admin portal.
