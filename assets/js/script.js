// Keep aligned with $nav-hamburger-max in _sass/_breakpoints.scss.
const NAV_HAMBURGER_QUERY = "(max-width: 1200px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Runs `update` at most once per frame while the page scrolls.
function onScrollFrame(update) {
  let scheduled = false;
  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }, { passive: true });
}

function initializeSite() {
  const year = new Date().getFullYear();
  const copyright = document.getElementById("copyright");
  if (copyright) copyright.textContent = `© Lucas Mathis Art ${year}`;

  // Alternate the homepage story backgrounds in reading order on mobile.
  document.querySelectorAll(".main-container-row .story-card").forEach((article, index) => {
    article.classList.toggle("article-warm", index % 2 === 1);
  });

  const header = document.querySelector("header");
  const navigation = header?.querySelector("nav");
  if (!navigation || typeof HTMLDialogElement === "undefined") return;

  // Labels come from _data/translations.yml through data attributes on the header.
  const label = (key, fallback) => header.dataset[key] || fallback;

  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", label("menuOpen", "Ouvrir le menu"));
  toggle.setAttribute("aria-haspopup", "dialog");
  toggle.setAttribute("aria-controls", "mobile-menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<span></span><span></span>';
  header.append(toggle);

  const dialog = document.createElement("dialog");
  dialog.id = "mobile-menu";
  dialog.className = "mobile-menu";
  dialog.setAttribute("aria-label", label("menuDialog", "Menu de navigation"));
  dialog.innerHTML = '<div class="mobile-menu-heading"><div class="mobile-menu-brand"><span>Lucas Mathis Art</span></div><button class="menu-close" type="button" autofocus><span></span><span></span></button></div>';
  dialog.querySelector(".menu-close").setAttribute("aria-label", label("menuClose", "Fermer le menu"));
  // The heading mirrors the header: brand title, close button.
  const mobileNav = navigation.cloneNode(true);
  mobileNav.setAttribute("aria-label", label("menuMobileNav", "Navigation mobile"));
  mobileNav.querySelectorAll(".current").forEach(link => link.setAttribute("aria-current", "page"));
  // The FR / EN switcher leaves the list of links for the linen strip below.
  const languageItem = mobileNav.querySelector(".nav-language");
  const languageSwitch = languageItem?.querySelector(".language-switch");
  languageItem?.remove();
  dialog.append(mobileNav);
  // Colophon at the foot of the menu (27 November 2026): e-mail and
  // Instagram, as in the site footer, then the FR / EN switcher.
  const { menuEmail: email, menuInstagramUrl: instagramUrl, menuInstagramHandle: instagramHandle } = header.dataset;
  if (email || instagramUrl || languageSwitch) {
    const colophon = document.createElement("div");
    colophon.className = "mobile-menu-colophon";
    if (email) {
      const mail = document.createElement("a");
      mail.href = `mailto:${email}`;
      mail.textContent = email;
      colophon.append(mail);
    }
    if (instagramUrl) {
      const instagram = document.createElement("a");
      instagram.href = instagramUrl;
      instagram.target = "_blank";
      instagram.rel = "noopener noreferrer";
      instagram.textContent = `${instagramHandle || "Instagram"} `;
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      instagram.append(arrow);
      // Opens in a new tab: said to screen readers (text from translations.yml).
      if (header.dataset.menuNewTab) {
        const note = document.createElement("span");
        note.className = "visually-hidden";
        note.textContent = ` ${header.dataset.menuNewTab}`;
        instagram.append(note);
      }
      colophon.append(instagram);
    }
    if (languageSwitch) colophon.append(languageSwitch);
    dialog.append(colophon);
  }
  document.body.append(dialog);
  header.classList.add("has-mobile-menu");

  let closing = false;
  let closeTimer;
  const finishClose = () => {
    clearTimeout(closeTimer);
    dialog.close();
    dialog.classList.remove("is-closing");
    document.documentElement.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    closing = false;
  };
  const closeMenu = () => {
    if (!dialog.open || closing) return;
    closing = true;
    if (matchMedia(REDUCED_MOTION_QUERY).matches) return finishClose();
    dialog.classList.add("is-closing");
    closeTimer = setTimeout(finishClose, 450);
  };
  toggle.addEventListener("click", event => {
    // Keep focus inside the dialog, but omit the initial ring for taps/clicks.
    dialog.classList.toggle("pointer-open", event.detail > 0);
    // The menu heading takes the header's current height and title size (full
    // or thin), so the brand and the close button sit where they were.
    // Unrounded, so that the menu's rule falls exactly on the header's.
    dialog.style.setProperty("--menu-heading-height", `${header.getBoundingClientRect().height}px`);
    dialog.classList.toggle("is-full", !header.classList.contains("is-condensed"));
    // On the homepage cover, the header has no rule yet (`is-at-cover`): the
    // menu's own rule waits for its page to arrive (_mobile-menu.scss).
    dialog.classList.toggle("is-at-cover", header.classList.contains("is-at-cover"));
    const brandTitle = header.querySelector(".brand-title");
    if (brandTitle) {
      dialog.style.setProperty("--menu-brand-size", getComputedStyle(brandTitle).fontSize);
      dialog.style.setProperty("--menu-brand-offset", `${brandTitle.getBoundingClientRect().top - header.getBoundingClientRect().top}px`);
    }
    dialog.showModal();
    toggle.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("menu-open");
  });
  dialog.addEventListener("keydown", () => {
    dialog.classList.remove("pointer-open");
  });
  dialog.querySelector(".menu-close").addEventListener("click", closeMenu);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeMenu();
  });
  dialog.addEventListener("animationend", event => {
    if (event.target === dialog && closing) finishClose();
  });
  // A link of the menu: the links leave first, as when the menu closes, while
  // the page stays, then the browser goes to the new page (28 November 2026,
  // _mobile-menu.scss). A modified click (new tab, etc.) or reduced
  // motion goes straight there, as before.
  mobileNav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    const leaveSlowly = !matchMedia(REDUCED_MOTION_QUERY).matches
      && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      && event.button === 0
      && !link.target
      && link.origin === location.origin;
    if (!leaveSlowly) return finishClose();
    event.preventDefault();
    dialog.classList.add("is-leaving");
    setTimeout(() => { location.href = link.href; }, 320);
  });
  // Back to this page from the history: the menu is closed again.
  window.addEventListener("pageshow", event => {
    if (event.persisted && dialog.open) {
      dialog.classList.remove("is-leaving");
      finishClose();
    }
  });
  matchMedia(NAV_HAMBURGER_QUERY).addEventListener("change", event => {
    if (!event.matches && dialog.open) finishClose();
  });
}

// Site header: fixed at the top of the window. On the homepage, the brand
// title first hangs across its bottom line and, as soon as the page scrolls,
// the header shrinks to a thinner version (wide screens only, see
// _masthead.scss); other pages keep the thin version.
// The page keeps a space the height of the full header, hanging title
// included (--masthead-height), so nothing moves when it shrinks.
function initializeMasthead() {
  const header = document.querySelector(".site-header[data-masthead]");
  if (!header) return;
  const brandTitle = header.querySelector(".brand-title");
  // Outside the homepage, the header stays in its thin version.
  const isStatic = header.hasAttribute("data-masthead-static");

  const root = document.documentElement;
  // Two thresholds, so that small scroll movements near the top of the page
  // do not make the header switch back and forth.
  const condenseAfter = 8;
  const expandBefore = 2;

  const update = () => {
    if (isStatic) return;
    const condensed = header.classList.contains("is-condensed");
    if (!condensed && window.scrollY > condenseAfter) header.classList.add("is-condensed");
    else if (condensed && window.scrollY < expandBefore) header.classList.remove("is-condensed");
  };
  const subtitle = header.querySelector(".brand-subtitle");
  // Full height: the header, plus the hanging title and the subtitle below it.
  const fullExtent = () => {
    const top = header.getBoundingClientRect().top;
    const bottoms = [brandTitle, subtitle].filter(Boolean).map(element => element.getBoundingClientRect().bottom - top);
    return Math.ceil(Math.max(header.offsetHeight, ...bottoms));
  };
  const measure = () => {
    const condensed = header.classList.contains("is-condensed");
    header.classList.add("is-measuring");
    header.classList.add("is-condensed");
    const thinHeight = header.offsetHeight;
    header.classList.remove("is-condensed");
    root.style.setProperty("--masthead-height", `${fullExtent()}px`);
    if (brandTitle) {
      const titleWidth = brandTitle.getBoundingClientRect().width;
      const fontSize = parseFloat(getComputedStyle(brandTitle).fontSize);
      header.style.setProperty("--masthead-title-gap-full", `${Math.ceil(titleWidth / 2 + fontSize * 0.35)}px`);
    }
    root.style.setProperty("--masthead-thin-height", `${thinHeight}px`);
    header.classList.toggle("is-condensed", condensed);
    void header.offsetHeight;
    header.classList.remove("is-measuring");
    update();
  };
  header.classList.add("is-fixed");
  if (isStatic) {
    const measureStatic = () => {
      const height = `${header.offsetHeight}px`;
      root.style.setProperty("--masthead-height", height);
      root.style.setProperty("--masthead-thin-height", height);
    };
    measureStatic();
    window.addEventListener("resize", measureStatic);
    window.addEventListener("load", measureStatic);
    document.fonts?.ready.then(measureStatic);
    return;
  }
  measure();
  onScrollFrame(update);
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  document.fonts?.ready.then(measure);
}

// The header's rule on the homepage cover (_masthead.scss, _cover.scss).
function initializeHeaderRule() {
  const header = document.querySelector(".site-header[data-masthead].has-cover");
  if (!header) return;
  // Homepage cover (direction A, 3 December 2026): the cover's linen edge
  // marks the bottom of the header, which draws no rule of its own
  // (`is-at-cover`, _cover.scss) until the whole cover, its lower linen
  // edge included, has scrolled past it (Lucas's request, 3 December 2026).
  const cover = document.querySelector(".home-cover");
  if (!cover) return;
  const update = () => {
    header.classList.toggle("is-at-cover", cover.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom);
  };
  onScrollFrame(update);
  window.addEventListener("resize", update);
  update();
}

// Safari's elastic overscroll shows the page's background colour: past the
// middle of the page, it takes the linen of the footer's strip, so the bottom
// end never flashes paper-white under it (_base.scss, `is-near-end`).
function initializeOverscroll() {
  const root = document.documentElement;
  const update = () => {
    const end = root.scrollHeight - window.innerHeight;
    root.classList.toggle("is-near-end", end > 0 && window.scrollY > end / 2);
  };
  onScrollFrame(update);
  window.addEventListener("resize", update);
  update();
}

// Focus rings for the keyboard only (28 November 2026). Safari on iPhone
// counts the focus that scripts give (the photo when the viewer closes, the
// viewer's buttons when it opens) as keyboard focus, and left a dark square
// on what had just been tapped. A touch or a click sets `is-pointer` on
// <html>, which hides the rings (_base.scss); the first key pressed brings
// them back.
function initializeFocusRings() {
  const root = document.documentElement;
  document.addEventListener("pointerdown", () => root.classList.add("is-pointer"), { capture: true, passive: true });
  document.addEventListener("keydown", event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    root.classList.remove("is-pointer");
  }, { capture: true });
}

// The FAQ of Prestations (3 December 2026, Lucas's request): each answer
// unfolds and folds back gently instead of appearing at once, quick enough
// never to keep the reader waiting. The height of the <details> is animated
// between that of its question alone and its full height; the answer fades
// in as it opens. Without JavaScript, or with reduced motion, the native
// behaviour stays. A second click during the motion turns it back from
// where it is.
function initializeFaq() {
  const items = document.querySelectorAll(".service-faq details");
  items.forEach(details => {
    const summary = details.querySelector("summary");
    if (!summary) return;
    let animation = null;
    summary.addEventListener("click", event => {
      if (matchMedia(REDUCED_MOTION_QUERY).matches || !details.animate) return;
      event.preventDefault();
      const closing = details.open && !details.classList.contains("is-closing");
      const startHeight = details.getBoundingClientRect().height;
      if (animation) animation.cancel();
      details.style.overflow = "hidden";
      if (closing) {
        details.classList.add("is-closing");
      } else {
        details.classList.remove("is-closing");
        details.open = true;
      }
      const endHeight = closing ? summary.getBoundingClientRect().height + 1 : details.scrollHeight + 1;
      animation = details.animate(
        { height: [`${startHeight}px`, `${endHeight}px`] },
        { duration: closing ? 220 : 280, easing: closing ? "cubic-bezier(.4, 0, .6, 1)" : "cubic-bezier(.22, .75, .2, 1)" }
      );
      const answer = details.querySelector("summary ~ *");
      if (answer && !closing) {
        answer.animate({ opacity: [0, 1] }, { duration: 280, easing: "ease-out" });
      }
      animation.onfinish = () => {
        if (closing) details.open = false;
        details.classList.remove("is-closing");
        details.style.overflow = "";
        animation = null;
      };
    });
  });
}

// Portfolio cards (14 December 2026, trial): on a touch screen, which has no
// hover, a first tap on a card's photograph shows its standfirst over it
// (.is-open, _portfolio.scss) and a second tap opens the story. A tap
// elsewhere closes the open card. Mouse and keyboard keep the plain link.
function initializePortfolioCards() {
  const cards = document.querySelectorAll(".portfolio-card-story");
  if (!cards.length) return;
  let lastPointer = "mouse";
  document.addEventListener("pointerdown", event => {
    lastPointer = event.pointerType;
    if (!event.target.closest(".portfolio-card-story")) {
      cards.forEach(card => card.classList.remove("is-open"));
    }
  }, true);
  cards.forEach(card => {
    const link = card.querySelector(".portfolio-card-image");
    if (!link || !card.querySelector(".portfolio-card-standfirst")) return;
    link.addEventListener("click", event => {
      if (lastPointer !== "touch" || card.classList.contains("is-open")) return;
      event.preventDefault();
      cards.forEach(other => other.classList.toggle("is-open", other === card));
    });
  });
}

function initialize() {
  initializeFocusRings();
  initializeFaq();
  initializeSite();
  initializeMasthead();
  initializeHeaderRule();
  initializeOverscroll();
  initializePortfolioCards();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize, { once: true });
} else {
  initialize();
}
