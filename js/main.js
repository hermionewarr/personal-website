import { loadPublications, renderPublicationItem } from "./publications.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (reduceMotion) {
    nodes.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((el) => observer.observe(el));
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

async function initPublications() {
  const firstList = document.querySelector("#pubs-first");
  const coList = document.querySelector("#pubs-co");
  const sourceNote = document.querySelector("#pubs-source");
  const scholarLink = document.querySelector("#scholar-profile-link");
  if (!firstList || !coList) return;

  const { source, publications } = await loadPublications();

  firstList.replaceChildren(...publications.firstAuthor.map(renderPublicationItem));
  coList.replaceChildren(...publications.coAuthor.map(renderPublicationItem));

  if (scholarLink && source.profileUrl) {
    scholarLink.href = source.profileUrl;
    scholarLink.hidden = false;
  }

  if (sourceNote) {
    sourceNote.textContent =
      source.kind === "cv-seed"
        ? "Listed from CV selected publications. Live Scholar fetch is unavailable (no public API); refresh via a JSON snapshot or by editing the data module."
        : source.note;
  }
}

function initHeroMotion() {
  if (reduceMotion) return;
  const hero = document.querySelector(".hero");
  if (!hero) return;
  requestAnimationFrame(() => hero.classList.add("is-ready"));
}

initNav();
initReveal();
initHeroMotion();
initPublications();
