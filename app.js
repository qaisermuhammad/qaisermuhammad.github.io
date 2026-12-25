/* ==========================================================================
   PERSONAL WEBSITE — APP
   --------------------------------------------------------------------------
   Renders the page from window.SITE (site-data.js) and handles:
   section scroll-spy, reading progress, case-note details, copy-email toast,
   and the Ctrl/Cmd + K quick-actions palette.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  if (!DATA || !DATA.profile) {
    const content = $("#content");
    if (content) {
      content.innerHTML =
        '<p style="padding: 3rem 0; font-size: 1rem;">Could not load <code>site-data.js</code>. Make sure it sits next to <code>index.html</code> and reload.</p>';
    }
    return;
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ESCAPES[char]);
  const pad2 = (number) => String(number).padStart(2, "0");

  /* Escape first, then turn **bold** and *italic* into real markup. */
  const rich = (value) =>
    esc(value)
      .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");

  /* Allow http(s), mailto, tel, anchors and local relative paths only. */
  function safeUrl(value) {
    const url = String(value || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^(#|\.\/|\/(?!\/)|[\w.-]+\/)/.test(url)) return url;
    return "";
  }

  function prettyUrl(url) {
    return String(url || "")
      .replace(/^https?:\/\/(www\.)?/i, "")
      .replace(/\/$/, "");
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "Me";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icon = (paths) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

  const ICONS = {
    arrowRight: icon('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
    arrowUpRight: icon('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
    arrowUp: icon('<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>'),
    mail: icon('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
    pin: icon('<path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>'),
    phone: icon('<path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"/>'),
    copy: icon('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>'),
    check: icon('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    search: icon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    plus: icon('<path d="M12 5v14M5 12h14"/>'),
    compass: icon('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>'),
    pen: icon('<path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14 7 3 3"/>'),
    code: icon('<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 5-3 14"/>'),
    users: icon('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6"/><path d="M17.5 14.2a5.2 5.2 0 0 1 3 4.8"/>'),
    spark: icon('<path d="M12 3.5 13.9 9l5.6 2-5.6 2L12 18.5 10.1 13 4.5 11l5.6-2L12 3.5Z"/>'),
  };

  const SECTIONS = [
    { id: "home", index: "01", navLabel: "Home", short: "Home", kicker: "Hello" },
    { id: "about", index: "02", navLabel: "About", short: "About", kicker: "About Me" },
    { id: "research", index: "03", navLabel: "Research", short: "Research", kicker: "Research Areas" },
    { id: "publications", index: "04", navLabel: "Publications", short: "Papers", kicker: "Publications" },
    { id: "projects", index: "05", navLabel: "Projects", short: "Projects", kicker: "Projects & Software" },
    { id: "approach", index: "06", navLabel: "Research Approach", short: "Approach", kicker: "Research Approach" },
    { id: "contact", index: "07", navLabel: "Contact", short: "Contact", kicker: "Contact" },
  ];

  const sectionById = (id) => SECTIONS.find((item) => item.id === id);

  const profile = DATA.profile;
  const email = String(profile.email || "").trim();
  const initials = String(profile.initials || getInitials(profile.name)).slice(0, 4);
  const photo = safeUrl(profile.photo);

  /* Where the sidebar / mobile "get in touch" controls should point. */
  const contactHref = email ? `mailto:${email}` : "#contact";
  const contactLabel = email ? "Let's work together" : "Get in touch";
  const contactAriaLabel = email ? `Email ${profile.name}` : "Jump to the contact section";

  const navigatorPlatform =
    (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "";
  const isMac = /mac|iphone|ipad|ipod/i.test(navigatorPlatform);
  const shortcutLabel = isMac ? "⌘K" : "Ctrl K";

  const socials = (Array.isArray(profile.socials) ? profile.socials : []).filter(
    (social) => social && social.label && safeUrl(social.url)
  );

  const palette = $("#palette");
  const paletteInput = $("#palette-input");
  const paletteList = $("#palette-list");

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Render: sidebar, mobile nav, top bar
     ------------------------------------------------------------------------ */

  function renderSocials() {
    if (!socials.length) return "";
    return `<ul class="side-socials" aria-label="Social profiles">${socials
      .map((social) => {
        const url = safeUrl(social.url);
        const external = /^https?:/i.test(url);
        return `<li><a href="${esc(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(social.label)}${ICONS.arrowUpRight}</a></li>`;
      })
      .join("")}</ul>`;
  }

  function renderSidebar() {
    const contactRows = [];
    if (email) {
      contactRows.push(
        `<a class="side-contact__row" href="mailto:${esc(email)}">${ICONS.mail}<span>${esc(email)}</span></a>`
      );
    }
    if (profile.phone) {
      const tel = String(profile.phone).replace(/[^\d+]/g, "");
      contactRows.push(
        `<a class="side-contact__row" href="tel:${esc(tel)}">${ICONS.phone}<span>${esc(profile.phone)}</span></a>`
      );
    }
    if (profile.location) {
      contactRows.push(`<p class="side-contact__row">${ICONS.pin}<span>${esc(profile.location)}</span></p>`);
    }

    const brandContent = photo ? `<img src="${esc(photo)}" alt="">` : `<span aria-hidden="true">${esc(initials)}</span>`;

    const navItems = SECTIONS.map(
      (section) => `
        <li>
          <a class="side-nav__link" href="#${section.id}" data-nav="${section.id}">
            <span class="side-nav__num" aria-hidden="true">${section.index}</span>
            <span class="side-nav__label">${section.navLabel}</span>
            <span class="side-nav__arrow" aria-hidden="true">${ICONS.arrowRight}</span>
          </a>
        </li>`
    ).join("");

    $("#sidebar").innerHTML = `
      <div class="sidebar__inner">
        <div class="brand-row">
          <a class="brand-mark${photo ? " brand-mark--photo" : ""}" href="#home" aria-label="${esc(profile.name)} — back to top">${brandContent}</a>
          ${
            profile.availability
              ? `<span class="availability"><span class="pulse-dot" aria-hidden="true"></span>${esc(profile.availability)}</span>`
              : ""
          }
        </div>

        <div class="hero">
          ${profile.eyebrow ? `<p class="eyebrow">${esc(profile.eyebrow)}</p>` : ""}
          <h1 class="hero__name${profile.name.length > 18 ? " hero__name--long" : ""}">${esc(profile.name)}</h1>
          ${profile.role ? `<p class="hero__role">${esc(profile.role)}</p>` : ""}
          ${profile.bio ? `<p class="hero__bio">${rich(profile.bio)}</p>` : ""}
        </div>

        ${contactRows.length ? `<div class="side-contact">${contactRows.join("")}</div>` : ""}
        ${renderSocials()}

        <nav class="side-nav" aria-label="Page sections">
          <ul class="side-nav__list">${navItems}</ul>
        </nav>

        <div class="side-foot">
          <a class="btn btn--primary btn--block" href="${esc(contactHref)}">
            ${ICONS.mail}<span>${esc(contactLabel)}</span>
          </a>
          ${profile.updated ? `<p class="side-foot__note">Updated ${esc(profile.updated)}</p>` : ""}
        </div>
      </div>`;
  }

  function renderMobileNav() {
    const brandContent = photo ? `<img src="${esc(photo)}" alt="">` : esc(initials);
    $("#mobile-nav").innerHTML = `
      <a class="mobile-nav__brand" href="#home" aria-label="${esc(profile.name)} — back to top">${brandContent}</a>
      <nav class="mobile-nav__scroll" aria-label="Page sections">
        ${SECTIONS.map(
          (section) => `<a class="mobile-nav__link" href="#${section.id}" data-nav="${section.id}">${section.short}</a>`
        ).join("")}
      </nav>
      <a class="mobile-nav__action" href="${esc(contactHref)}" aria-label="${esc(contactAriaLabel)}" title="${esc(contactLabel)}">
        ${ICONS.mail}
      </a>`;
  }

  function renderTopbar() {
    const site = DATA.site || {};
    const note = profile.updated
      ? `Portfolio · Updated ${profile.updated}`
      : site.topbarNote || "Portfolio & selected projects";
    $("#topbar-note").textContent = note;
    $("#quick-btn-icon").innerHTML = ICONS.search;
    $("#quick-kbd").textContent = shortcutLabel;
  }

  function renderPrintHeader() {
    const parts = [email, profile.phone, profile.location].filter(Boolean);
    $("#print-header").innerHTML = `
      <p class="print-header__name">${esc(profile.name)}</p>
      ${profile.role ? `<p class="print-header__role">${esc(profile.role)}</p>` : ""}
      ${parts.length ? `<p class="print-header__contact">${parts.map(esc).join(" · ")}</p>` : ""}`;
  }

  /* ------------------------------------------------------------------------
     Render: main sections
     ------------------------------------------------------------------------ */

  function sectionHead(id, extra = "") {
    const section = sectionById(id);
    return `
      <header class="section-head reveal">
        <span class="section-head__index">${section.index}</span>
        <span class="section-head__kicker">${section.kicker}</span>
        <span class="section-head__rule" aria-hidden="true"></span>
        ${extra ? `<span class="section-head__extra">${esc(extra)}</span>` : ""}
      </header>`;
  }

  function tagsMarkup(tags, label = "Skills and tools") {
    const items = (Array.isArray(tags) ? tags : []).filter(Boolean);
    if (!items.length) return "";
    return `<ul class="tags" aria-label="${esc(label)}">${items.map((tag) => `<li>${esc(tag)}</li>`).join("")}</ul>`;
  }

  function renderHome() {
    const home = DATA.home || {};
    const stats = (Array.isArray(home.stats) ? home.stats : []).filter((stat) => stat && (stat.value || stat.label));
    const now = home.now;
    const themes = (Array.isArray(DATA.research && DATA.research.items) ? DATA.research.items : [])
      .filter((item) => item && item.title)
      .slice(0, 4);

    return `
      <section class="section section--home" id="home" aria-labelledby="home-title">
        ${sectionHead("home")}
        <h2 class="statement reveal" id="home-title">${rich(home.statement || "")}</h2>

        <div class="intro-grid">
          <p class="intro-summary reveal" style="--delay: 0.06s">${rich(home.summary || "")}</p>
          ${
            now
              ? `<aside class="now-card reveal" style="--delay: 0.12s" aria-label="${esc(now.label || "Currently")}">
                  <div class="now-card__top">
                    <span class="pulse-dot" aria-hidden="true"></span>
                    <span class="now-card__label">${esc(now.label || "Currently")}</span>
                  </div>
                  ${now.title ? `<p class="now-card__title">${rich(now.title)}</p>` : ""}
                  ${now.note ? `<p class="now-card__note">${rich(now.note)}</p>` : ""}
                </aside>`
              : ""
          }
        </div>

        ${
          stats.length
            ? `<dl class="stats">
                ${stats
                  .map(
                    (stat, index) => `
                  <div class="stat reveal" style="--delay: ${(0.08 + index * 0.06).toFixed(2)}s">
                    <dt class="stat__label">${esc(stat.label || "")}</dt>
                    <dd class="stat__value">${esc(stat.value || "")}</dd>
                  </div>`
                  )
                  .join("")}
              </dl>`
            : ""
        }
        ${
          themes.length
            ? `<div class="home-themes reveal">
                <div class="home-themes__head">
                  <h3>Research themes</h3>
                  <a href="#research">Explore research ${ICONS.arrowRight}</a>
                </div>
                <ul>${themes.map((item) => `<li><a href="#research">${esc(item.title)}</a></li>`).join("")}</ul>
              </div>`
            : ""
        }
      </section>`;
  }

  function renderResearch() {
    const research = DATA.research || {};
    const items = (Array.isArray(research.items) ? research.items : []).filter(
      (item) => item && (item.title || item.text)
    );
    const cards = items
      .map(
        (item, index) => `
          <article class="skill-card research-card reveal" style="--delay: ${Math.min((index % 2) * 0.07, 0.1).toFixed(2)}s">
            <div class="skill-card__top">
              <span class="skill-card__icon" aria-hidden="true">${ICONS.compass}</span>
              <span class="skill-card__num">${pad2(index + 1)}</span>
            </div>
            <h3 class="skill-card__title">${esc(item.title || "")}</h3>
            ${item.text ? `<p class="research-card__text">${rich(item.text)}</p>` : ""}
            ${tagsMarkup(item.tags, `${item.title || "Research"} topics`)}
          </article>`
      )
      .join("");

    return `
      <section class="section" id="research" aria-labelledby="research-title">
        ${sectionHead("research", items.length ? `${items.length} areas` : "")}
        <div class="section-intro">
          <h2 class="section-title reveal" id="research-title">${rich(research.statement || "Research")}</h2>
          ${research.lede ? `<p class="section-lede reveal" style="--delay: 0.06s">${rich(research.lede)}</p>` : ""}
        </div>
        <div class="skills-grid research-grid">${cards}</div>
      </section>`;
  }

  function renderPublications() {
    const publications = DATA.publications || {};
    const items = (Array.isArray(publications.items) ? publications.items : []).filter(
      (item) => item && (item.title || item.text)
    );
    const cards = items
      .map((item, index) => {
        const links = (Array.isArray(item.links) ? item.links : []).filter(
          (link) => link && link.label && safeUrl(link.url)
        );
        return `
          <article class="project publication-card reveal" style="--delay: ${Math.min((index % 2) * 0.08, 0.1).toFixed(2)}s">
            <div class="project__body">
              <p class="publication-card__type">${esc(item.type || "")}</p>
              <div class="project__title-row">
                <h3 class="project__title">${esc(item.title || "")}</h3>
                ${item.year ? `<span class="project__year">${esc(item.year)}</span>` : ""}
              </div>
              ${item.text ? `<p class="project__blurb">${rich(item.text)}</p>` : ""}
              ${
                links.length
                  ? `<ul class="project__links" aria-label="Publication links">${links
                      .map(
                        (link) =>
                          `<li><a href="${esc(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">${esc(link.label)}${ICONS.arrowUpRight}</a></li>`
                      )
                      .join("")}</ul>`
                  : ""
              }
            </div>
          </article>`;
      })
      .join("");

    return `
      <section class="section" id="publications" aria-labelledby="publications-title">
        ${sectionHead("publications", items.length ? `${items.length} confirmed` : "")}
        <div class="section-intro">
          <h2 class="section-title reveal" id="publications-title">${rich(publications.statement || "Publications")}</h2>
          ${publications.lede ? `<p class="section-lede reveal" style="--delay: 0.06s">${rich(publications.lede)}</p>` : ""}
        </div>
        <div class="projects publication-grid">${cards}</div>
        ${publications.note ? `<p class="publication-note reveal">${rich(publications.note)}</p>` : ""}
      </section>`;
  }

  function renderProjects() {
    const projects = (Array.isArray(DATA.projects) ? DATA.projects : []).filter(Boolean);
    const projectSection = DATA.projectSection || {};
    const themes = ["ember", "cobalt", "moss", "plum", "sand"];

    const projectCards = projects
      .map((project, index) => {
        const theme = themes.includes(project.theme) ? project.theme : themes[index % themes.length];
        const image = safeUrl(project.image);
        const alt = project.imageAlt || `${project.title || "Project"} preview`;
        const notes = (Array.isArray(project.caseNotes) ? project.caseNotes : []).filter(
          (note) => note && (note.label || note.text)
        );
        const links = (Array.isArray(project.links) ? project.links : []).filter(
          (link) => link && link.label && safeUrl(link.url)
        );
        const number = pad2(index + 1);
        const outcome = project.outcome && (project.outcome.value || project.outcome.label) ? project.outcome : null;

        const cover = image
          ? `<div class="project__cover project__cover--${theme} has-image">
              <img class="project__img" src="${esc(image)}" alt="${esc(alt)}" loading="lazy" decoding="async">
              <div class="project__cover-top">
                <span class="project__case">Project ${number}</span>
                ${project.category ? `<span class="project__category">${esc(project.category)}</span>` : ""}
              </div>
            </div>`
          : `<div class="project__cover project__cover--${theme}">
              <div class="project__cover-top">
                <span class="project__case">Project ${number}</span>
                ${project.category ? `<span class="project__category">${esc(project.category)}</span>` : ""}
              </div>
              <span class="project__index" aria-hidden="true">${number}</span>
              <span class="project__art" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>`;

        return `
          <article class="project reveal" style="--delay: ${Math.min((index % 2) * 0.08, 0.1).toFixed(2)}s">
            ${cover}
            <div class="project__body">
              <div class="project__title-row">
                <h3 class="project__title">${esc(project.title || "")}</h3>
                ${project.year ? `<span class="project__year">${esc(project.year)}</span>` : ""}
              </div>
              ${project.blurb ? `<p class="project__blurb">${rich(project.blurb)}</p>` : ""}
              ${
                outcome
                  ? `<div class="project__outcome">
                      ${outcome.value ? `<span class="project__outcome-value">${esc(outcome.value)}</span>` : ""}
                      ${outcome.label ? `<span class="project__outcome-label">${esc(outcome.label)}</span>` : ""}
                    </div>`
                  : ""
              }
              ${tagsMarkup(project.tags, `${project.title || "Project"} skills and tools`)}
              ${
                notes.length
                  ? `<details class="case-notes">
                      <summary>
                        <span class="case-notes__label case-notes__label--closed">Project notes</span>
                        <span class="case-notes__label case-notes__label--open">Hide project notes</span>
                        <span class="case-notes__icon" aria-hidden="true">${ICONS.plus}</span>
                      </summary>
                      <dl class="case-notes__body">
                        ${notes
                          .map(
                            (note) => `
                          <div class="case-notes__row">
                            ${note.label ? `<dt>${esc(note.label)}</dt>` : ""}
                            ${note.text ? `<dd>${rich(note.text)}</dd>` : ""}
                          </div>`
                          )
                          .join("")}
                      </dl>
                    </details>`
                  : ""
              }
              ${
                links.length
                  ? `<ul class="project__links" aria-label="Project links">${links
                      .map(
                        (link) =>
                          `<li><a href="${esc(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">${esc(link.label)}${ICONS.arrowUpRight}</a></li>`
                      )
                      .join("")}</ul>`
                  : ""
              }
            </div>
          </article>`;
      })
      .join("");

    return `
      <section class="section" id="projects" aria-labelledby="projects-title">
        ${sectionHead("projects", projects.length ? `${projects.length} projects` : "")}
        <div class="section-intro">
          <h2 class="section-title reveal" id="projects-title">${rich(projectSection.statement || "Things I've *built.*")}</h2>
          ${projectSection.lede ? `<p class="section-lede reveal" style="--delay: 0.06s">${rich(projectSection.lede)}</p>` : ""}
        </div>
        <div class="projects">${projectCards}</div>
        ${
          projectSection.progressNote
            ? `<aside class="projects-note reveal"><strong>Research in progress</strong><p>${rich(projectSection.progressNote)}</p></aside>`
            : ""
        }
      </section>`;
  }

  function renderAbout() {
    const about = DATA.about || {};
    const groups = (Array.isArray(DATA.skillGroups) ? DATA.skillGroups : []).filter(Boolean);
    const paragraphs = (Array.isArray(about.paragraphs) ? about.paragraphs : []).filter(Boolean);
    const facts = about.facts;
    const factItems = (Array.isArray(facts && facts.items) ? facts.items : []).filter(
      (item) => item && (item.label || item.text)
    );

    const cards = groups
      .map((group, index) => {
        const items = (Array.isArray(group.items) ? group.items : []).filter(Boolean);
        const iconSvg = Object.prototype.hasOwnProperty.call(ICONS, group.icon) ? ICONS[group.icon] : ICONS.spark;
        return `
          <article class="skill-card reveal" style="--delay: ${Math.min((index % 2) * 0.07 + Math.floor(index / 2) * 0.04, 0.16).toFixed(2)}s">
            <div class="skill-card__top">
              <span class="skill-card__icon" aria-hidden="true">${iconSvg}</span>
              <span class="skill-card__num" aria-hidden="true">${pad2(index + 1)}</span>
            </div>
            <h3 class="skill-card__title">${esc(group.title || "")}</h3>
            ${items.length ? `<ul class="skill-list">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
          </article>`;
      })
      .join("");

    return `
      <section class="section about" id="about" aria-labelledby="about-title">
        ${sectionHead("about")}
        <div class="section-intro">
          <h2 class="section-title reveal" id="about-title">${rich(about.statement || "About me")}</h2>
          ${about.lede ? `<p class="section-lede reveal" style="--delay: 0.06s">${rich(about.lede)}</p>` : ""}
        </div>

        <div class="intro-grid about-grid">
          ${
            paragraphs.length
              ? `<div class="intro-summary reveal" style="--delay: 0.04s">
                  ${paragraphs.map((paragraph) => `<p>${rich(paragraph)}</p>`).join("")}
                </div>`
              : ""
          }
          ${
            facts
              ? `<aside class="now-card reveal" style="--delay: 0.1s" aria-label="${esc(facts.label || "At a glance")}">
                  <div class="now-card__top">
                    <span class="pulse-dot" aria-hidden="true"></span>
                    <span class="now-card__label">${esc(facts.label || "At a glance")}</span>
                  </div>
                  ${facts.title ? `<p class="now-card__title">${rich(facts.title)}</p>` : ""}
                  ${facts.note ? `<p class="now-card__note">${rich(facts.note)}</p>` : ""}
                  ${
                    factItems.length
                      ? `<ul class="fact-list">${factItems
                          .map((item) => `<li><strong>${esc(item.label || "")}</strong><span>${rich(item.text || "")}</span></li>`)
                          .join("")}</ul>`
                      : ""
                  }
                  ${
                    facts.linkLabel && safeUrl(facts.linkUrl)
                      ? `<a class="now-card__link" href="${esc(safeUrl(facts.linkUrl))}">${esc(facts.linkLabel)}${ICONS.arrowUpRight}</a>`
                      : ""
                  }
                </aside>`
              : ""
          }
        </div>

        ${
          groups.length
            ? `<div class="about__toolkit">
                <div class="about__toolkit-head reveal">
                  <h3 class="about__toolkit-title">What I work with</h3>
                  <span class="about__toolkit-rule" aria-hidden="true"></span>
                  <span class="about__toolkit-count">${pad2(groups.length)} areas</span>
                </div>
                <div class="skills-grid">${cards}</div>
              </div>`
            : ""
        }

        ${
          about.interests
            ? `<div class="interests reveal" style="--delay: 0.06s">
                <span class="interests__label">Off the clock</span>
                <p class="interests__text">${rich(about.interests)}</p>
              </div>`
            : ""
        }
      </section>`;
  }

  function renderApproach() {
    const approach = DATA.approach || {};
    const items = (Array.isArray(approach.items) ? approach.items : []).filter(
      (item) => item && (item.title || item.text)
    );
    const cards = items
      .map(
        (item, index) => `
          <article class="skill-card approach-card reveal" style="--delay: ${Math.min(index * 0.05, 0.12).toFixed(2)}s">
            <div class="skill-card__top">
              <span class="skill-card__icon" aria-hidden="true">${ICONS.check}</span>
              <span class="skill-card__num">${pad2(index + 1)}</span>
            </div>
            <h3 class="skill-card__title">${esc(item.title || "")}</h3>
            ${item.text ? `<p class="research-card__text">${rich(item.text)}</p>` : ""}
          </article>`
      )
      .join("");

    return `
      <section class="section" id="approach" aria-labelledby="approach-title">
        ${sectionHead("approach")}
        <div class="section-intro">
          <h2 class="section-title reveal" id="approach-title">${rich(approach.statement || "Research approach")}</h2>
        </div>
        <div class="skills-grid approach-grid">${cards}</div>
      </section>`;
  }

  function renderFooter() {
    const contact = DATA.contact || {};
    const year = new Date().getFullYear();
    const contactSection = sectionById("contact");
    const contactActions = email
      ? `<a class="btn btn--primary btn--lg" href="mailto:${esc(email)}">${ICONS.mail}<span>Email me</span></a>
         <button class="btn btn--ghost-light btn--lg" type="button" data-action="copy-email">${ICONS.copy}<span>Copy email</span></button>
         <p class="cta__email">${esc(email)}</p>`
      : socials.length
        ? socials
            .map(
              (social) =>
                `<a class="btn btn--ghost-light btn--lg" href="${esc(safeUrl(social.url))}" target="_blank" rel="noopener noreferrer">${esc(social.label)}${ICONS.arrowUpRight}</a>`
            )
            .join("")
        : "";

    $("#footer-inner").innerHTML = `
      <section class="cta reveal" id="contact" aria-labelledby="cta-title">
        <div class="cta__copy">
          <p class="cta__kicker">
            <span class="cta__kicker-index">${contactSection.index}</span>
            <span>${contactSection.kicker}</span>
            <span class="cta__kicker-rule" aria-hidden="true"></span>
          </p>
          <h2 class="cta__title" id="cta-title">${rich(contact.headline || "")}</h2>
          ${contact.text ? `<p class="cta__text">${rich(contact.text)}</p>` : ""}
          ${contact.profilesNote ? `<p class="cta__text cta__profiles">${rich(contact.profilesNote)}</p>` : ""}
        </div>
        ${contactActions ? `<div class="cta__actions">${contactActions}</div>` : ""}
      </section>
      <div class="footer-bar">
        <p class="footer-bar__copy">© ${year} ${esc(profile.name)}. Academic and software portfolio.</p>
        ${profile.updated ? `<p class="footer-bar__meta">Last updated ${esc(profile.updated)}</p>` : ""}
        <a class="footer-bar__top" href="#home">Back to top ${ICONS.arrowUp}</a>
      </div>`;
  }

  function renderContent() {
    $("#content").innerHTML = [
      renderHome(),
      renderAbout(),
      renderResearch(),
      renderPublications(),
      renderProjects(),
      renderApproach(),
    ].join("");
  }

  /* ------------------------------------------------------------------------
     Head metadata + structured data
     ------------------------------------------------------------------------ */

  function setMeta(selector, content) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("content", content);
  }

  function syncMeta() {
    const site = DATA.site || {};
    if (site.title) {
      document.title = site.title;
      setMeta('meta[property="og:title"]', site.title);
      setMeta('meta[name="twitter:title"]', site.title);
    }
    if (site.description) {
      setMeta('meta[name="description"]', site.description);
      setMeta('meta[property="og:description"]', site.description);
      setMeta('meta[name="twitter:description"]', site.description);
    }
    if (profile.name) {
      setMeta('meta[name="author"]', profile.name);
      setMeta('meta[property="og:image:alt"]', `${profile.name}${profile.role ? " — " + profile.role : ""}`);
    }
  }

  function injectStructuredData() {
    if (!profile.name) return;
    const person = { "@context": "https://schema.org", "@type": "Person", name: profile.name };
    if (profile.role) person.jobTitle = profile.role;
    if (email) person.email = `mailto:${email}`;
    if (profile.phone) person.telephone = profile.phone;
    if (profile.location) person.address = profile.location;
    const sameAs = socials.map((social) => safeUrl(social.url)).filter((url) => /^https?:/i.test(url));
    if (sameAs.length) person.sameAs = sameAs;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(person);
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------------
     Reveal animations
     ------------------------------------------------------------------------ */

  function initReveal() {
    const elements = $$(".reveal");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ------------------------------------------------------------------------
     Reading progress + scroll-spy navigation
     ------------------------------------------------------------------------ */

  const progressBar = $("#progress-bar");
  let scrollTicking = false;
  let currentActiveSection = null;

  function setActiveSection(id) {
    if (id === currentActiveSection) return;
    const previous = currentActiveSection;
    currentActiveSection = id;

    $$("[data-nav]").forEach((link) => {
      const active = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    /* Keep the active chip visible in the horizontal mobile nav. */
    const scroller = $(".mobile-nav__scroll");
    if (scroller && previous !== null) {
      const activeLink = $(`.mobile-nav__link[data-nav="${id}"]`, scroller);
      if (activeLink) {
        const scrollerRect = scroller.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const target =
          scroller.scrollLeft + (linkRect.left - scrollerRect.left) - (scroller.clientWidth - linkRect.width) / 2;
        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        const clamped = Math.max(0, Math.min(maxScroll, target));
        scroller.scrollTo({ left: clamped, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    }
  }

  function updateScrollUI() {
    scrollTicking = false;
    const root = document.documentElement;
    const scrollTop = window.scrollY || root.scrollTop || 0;
    const maxScroll = root.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

    let current = SECTIONS[0].id;
    const probe = window.innerHeight * 0.35;
    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element && element.getBoundingClientRect().top <= probe) current = section.id;
    });
    if (maxScroll > 0 && scrollTop >= maxScroll - 2) current = SECTIONS[SECTIONS.length - 1].id;

    setActiveSection(current);
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  function initScrollSpy() {
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    window.addEventListener("load", requestScrollUpdate);
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(requestScrollUpdate);
      observer.observe(document.body);
    }
    updateScrollUI();
  }

  function handleInitialHash() {
    if (!window.location.hash || window.location.hash.length < 2) return;

    let id = "";
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch (error) {
      return;
    }
    if (!SECTIONS.some((section) => section.id === id)) return;

    const target = document.getElementById(id);
    if (!target) return;

    window.requestAnimationFrame(() => {
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      target.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = previousBehavior;
      requestScrollUpdate();
    });
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.innerHTML = `${ICONS.check}<span>${esc(message)}</span>`;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  /* ------------------------------------------------------------------------
     Copy email
     ------------------------------------------------------------------------ */

  function legacyCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  async function copyEmail() {
    if (!email) {
      showToast("No email address to copy.");
      return;
    }

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (error) {
        copied = false;
      }
    }
    if (!copied) copied = legacyCopy(email);

    if (copied) showToast(`Email copied — ${email}`);
    else showToast(`Couldn't copy automatically. Email: ${email}`);
  }

  function initActions() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-action]");
      if (!trigger) return;

      if (trigger.getAttribute("data-action") === "copy-email") {
        event.preventDefault();
        copyEmail();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Quick-actions command palette (Ctrl / Cmd + K)
     ------------------------------------------------------------------------ */

  let paletteActions = [];
  let paletteFiltered = [];
  let paletteIndex = 0;
  let lastFocusedElement = null;

  function buildActions() {
    const actions = SECTIONS.map((section) => ({
      label: `Go to ${section.navLabel}`,
      hint: section.index,
      icon: "arrowRight",
      run: () => goToSection(section.id),
    }));

    if (email) {
      actions.push({
        label: "Copy email address",
        hint: email,
        icon: "copy",
        run: copyEmail,
      });
      actions.push({
        label: "Send an email",
        hint: "Open mail app",
        icon: "mail",
        run: () => {
          window.location.href = `mailto:${email}`;
        },
      });
    }

    socials.forEach((social) => {
      const url = safeUrl(social.url);
      actions.push({
        label: `Open ${social.label}`,
        hint: prettyUrl(url),
        icon: "arrowUpRight",
        run: () => {
          window.open(url, "_blank", "noopener,noreferrer");
        },
      });
    });

    return actions;
  }

  function filterActions(query) {
    const needle = query.trim().toLowerCase();
    if (!needle) return paletteActions.slice();
    const terms = needle.split(/\s+/);
    return paletteActions.filter((action) => {
      const haystack = `${action.label} ${action.hint || ""}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }

  function updatePaletteSelection(shouldScroll) {
    const items = $$(".palette__item", paletteList);
    items.forEach((item, index) => {
      item.setAttribute("aria-selected", index === paletteIndex ? "true" : "false");
    });

    const activeItem = items[paletteIndex];
    if (!activeItem) {
      paletteInput.setAttribute("aria-activedescendant", "");
      return;
    }
    paletteInput.setAttribute("aria-activedescendant", activeItem.id);
    if (shouldScroll) activeItem.scrollIntoView({ block: "nearest" });
  }

  function renderPalette(query) {
    paletteFiltered = filterActions(query);
    paletteIndex = 0;

    if (!paletteFiltered.length) {
      paletteList.innerHTML = `<li class="palette__empty" role="presentation">No actions match “${esc(
        query.trim()
      )}”. Try “email”, “projects”, or a section name.</li>`;
      paletteInput.setAttribute("aria-activedescendant", "");
      return;
    }

    paletteList.innerHTML = paletteFiltered
      .map(
        (action, index) => `
        <li class="palette__item" id="palette-opt-${index}" role="option" aria-selected="${index === 0}" data-index="${index}">
          <span class="palette__item-icon" aria-hidden="true">${ICONS[action.icon] || ICONS.arrowRight}</span>
          <span class="palette__item-label">${esc(action.label)}</span>
          ${action.hint ? `<span class="palette__item-hint">${esc(action.hint)}</span>` : ""}
        </li>`
      )
      .join("");

    paletteList.scrollTop = 0;
    updatePaletteSelection(false);
  }

  function openPalette() {
    if (!palette || !paletteInput) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    paletteActions = buildActions();
    palette.hidden = false;
    document.body.classList.add("palette-open");
    const quickBtn = $("#quick-btn");
    if (quickBtn) quickBtn.setAttribute("aria-expanded", "true");
    paletteInput.value = "";
    renderPalette("");
    window.requestAnimationFrame(() => paletteInput.focus());
  }

  function closePalette(restoreFocus = true) {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    document.body.classList.remove("palette-open");
    const quickBtn = $("#quick-btn");
    if (quickBtn) quickBtn.setAttribute("aria-expanded", "false");

    if (restoreFocus) {
      const fallback = quickBtn && quickBtn.offsetParent !== null ? quickBtn : null;
      const target =
        lastFocusedElement && lastFocusedElement !== document.body && document.contains(lastFocusedElement)
          ? lastFocusedElement
          : fallback;
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    }
    lastFocusedElement = null;
  }

  function goToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  function runPaletteAction(index) {
    const action = paletteFiltered[index];
    if (!action) return;
    closePalette(true);
    action.run();
  }

  function handlePaletteInputKeydown(event) {
    if (event.isComposing) return;
    const count = paletteFiltered.length;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!count) return;
      const direction = event.key === "ArrowDown" ? 1 : -1;
      paletteIndex = (paletteIndex + direction + count) % count;
      updatePaletteSelection(true);
    } else if (event.key === "Home" && count) {
      event.preventDefault();
      paletteIndex = 0;
      updatePaletteSelection(true);
    } else if (event.key === "End" && count) {
      event.preventDefault();
      paletteIndex = count - 1;
      updatePaletteSelection(true);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (count) runPaletteAction(paletteIndex);
    } else if (event.key === "Tab") {
      /* The search input is the only tabbable control in the dialog. */
      event.preventDefault();
    }
  }

  function handleGlobalKeydown(event) {
    const key = String(event.key || "").toLowerCase();
    if ((event.metaKey || event.ctrlKey) && !event.altKey && key === "k") {
      event.preventDefault();
      if (!palette || palette.hidden) openPalette();
      else closePalette(true);
      return;
    }
    if (key === "escape" && palette && !palette.hidden) {
      event.preventDefault();
      closePalette(true);
    }
  }

  function initPalette() {
    const quickBtn = $("#quick-btn");
    if (quickBtn) quickBtn.addEventListener("click", openPalette);
    if (!palette || !paletteInput || !paletteList) return;

    const searchIcon = $("#palette-search-icon");
    if (searchIcon) searchIcon.innerHTML = ICONS.search;

    paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));
    paletteInput.addEventListener("keydown", handlePaletteInputKeydown);

    paletteList.addEventListener("click", (event) => {
      const item = event.target.closest(".palette__item");
      if (!item) return;
      const index = Number(item.dataset.index);
      if (Number.isInteger(index)) runPaletteAction(index);
    });

    paletteList.addEventListener("mousemove", (event) => {
      const item = event.target.closest(".palette__item");
      if (!item) return;
      const index = Number(item.dataset.index);
      if (Number.isInteger(index) && index !== paletteIndex) {
        paletteIndex = index;
        updatePaletteSelection(false);
      }
    });

    palette.addEventListener("click", (event) => {
      if (event.target.closest("[data-palette-close]")) closePalette(true);
    });

    document.addEventListener("keydown", handleGlobalKeydown);
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  function init() {
    syncMeta();
    injectStructuredData();
    renderSidebar();
    renderMobileNav();
    renderTopbar();
    renderContent();
    renderPrintHeader();
    renderFooter();
    initReveal();
    initScrollSpy();
    initPalette();
    initActions();
    handleInitialHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
