const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Subtle reveal effect, with a graceful fallback for browsers without IntersectionObserver.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-main, .about-facts, .research-card, .publication, .featured-project, .principles-grid > div"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));

  const sectionLinks = document.querySelectorAll(".side-nav__link, .mobile-nav__link");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-20% 0px -65% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Placeholder social links are intentionally disabled until real profile URLs are supplied.
document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Replace this placeholder with your verified profile URL in index.html.");
  });
});
