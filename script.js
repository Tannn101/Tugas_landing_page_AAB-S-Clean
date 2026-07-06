/* ── 1. NAVBAR: shadow + bg on scroll ── */
const nav = document.querySelector("nav");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);

    // show WA float after 300px
    document
      .getElementById("waFloat")
      .classList.toggle("show", window.scrollY > 300);
  },
  { passive: true },
);

/* ── 2. FADE-IN ON SCROLL ── */
const fadeEls = document.querySelectorAll(
  ".service-card, .why-item, .review-card, .stats-cell, .hero-stats > div, .section-header",
);
fadeEls.forEach((el, i) => {
  el.classList.add("fade-up");
  // stagger within sibling groups
  const siblings = el.parentElement.children;
  const idx = Array.from(siblings).indexOf(el);
  if (idx === 1) el.classList.add("delay-1");
  if (idx === 2) el.classList.add("delay-2");
  if (idx === 3) el.classList.add("delay-3");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
fadeEls.forEach((el) => observer.observe(el));

/* ── 3. NUMBER COUNTER ── */
const counters = [
  {
    selector: ".hero-stats .stat-num:nth-child(1)",
    target: 4.8,
    decimals: 1,
    suffix: "",
  },
  {
    selector: ".hero-stats .stat-num:nth-child(2)",
    target: 73,
    decimals: 0,
    suffix: "+",
  },
];

// Assign data-target to stat nums in hero
const statNums = document.querySelectorAll(".hero-stats .stat-num");
const statData = [
  { target: 4.8, decimals: 1, suffix: "" },
  { target: 73, decimals: 0, suffix: "+" },
  { target: null }, // jam buka — skip
];
statNums.forEach((el, i) => {
  if (statData[i] && statData[i].target !== null) {
    el.dataset.target = statData[i].target;
    el.dataset.decimals = statData[i].decimals;
    el.dataset.suffix = statData[i].suffix;
  }
});

// Also animate stats-cell numbers
const cellNums = document.querySelectorAll(".stats-cell-num");
const cellData = [
  { target: 4.8, decimals: 1 },
  { target: 73, decimals: 0 },
  { target: 12, decimals: 0 },
  { target: 3, decimals: 0 },
];
cellNums.forEach((el, i) => {
  if (cellData[i]) {
    el.dataset.target = cellData[i].target;
    el.dataset.decimals = cellData[i].decimals;
    el.dataset.suffix = el.querySelector("span")
      ? el.querySelector("span").textContent
      : "";
    // store original inner so we can replace
    el.dataset.ready = "1";
  }
});

function animateCounter(el) {
  if (el.dataset.animated) return;
  el.dataset.animated = "1";

  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals) || 0;
  const suffix = el.dataset.suffix || "";
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = (target * eased).toFixed(decimals);

    // For stats-cell-num, keep the <span> intact
    if (el.classList.contains("stats-cell-num")) {
      const spanEl = el.querySelector("span");
      const spanText = spanEl ? spanEl.outerHTML : "";
      el.innerHTML = value + spanText;
    } else {
      // hero stat-num: keep inner <span> for suffix color
      const spanEl = el.querySelector("span");
      if (spanEl) {
        el.firstChild.textContent = value.toString().split(".")[0];
        if (decimals > 0)
          spanEl.textContent = "." + value.toString().split(".")[1] + suffix;
      } else {
        el.textContent = value + suffix;
      }
    }

    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && e.target.dataset.target) {
        animateCounter(e.target);
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll("[data-target]")
  .forEach((el) => counterObserver.observe(el));

/* ── 4. SMOOTH ACTIVE NAV LINK ── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const linkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => {
          a.style.color =
            a.getAttribute("href") === "#" + e.target.id ? "#fff" : "";
        });
      }
    });
  },
  { threshold: 0.4 },
);
sections.forEach((s) => linkObserver.observe(s));
