/* =========================================================
   Elakkiya S - Portfolio scripts
   1. Mobile menu  2. Typing titles  3. Scroll reveal
   4. Active nav link  5. Placeholder links  6. Contact form
   ========================================================= */

document.documentElement.classList.add("js");

/* ---------- 1. Mobile menu ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-links");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
// Close the menu after tapping a link or pressing Escape
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- 2. Typing animation for the titles ---------- */
const titles = ["Aspiring Data Analyst", "Python Developer"];
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  let titleIndex = 0, charIndex = titles[0].length, deleting = true;
  function type() {
    const word = titles[titleIndex];
    charIndex += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, charIndex);
    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }   // pause when fully typed
    else if (deleting && charIndex === 0) { deleting = false; titleIndex = (titleIndex + 1) % titles.length; delay = 400; }
    setTimeout(type, delay);
  }
  setTimeout(type, 1800);
}

/* ---------- 3. Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* ---------- 4. Highlight the current section in the nav ---------- */
const navLinks = document.querySelectorAll(".nav-links a");
const sections = [...navLinks].map((a) => document.querySelector(a.getAttribute("href")));
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && spy.observe(s));
}

/* ---------- 5. Placeholder links ---------- */
// Links marked data-placeholder do nothing until you add a real URL.
document.querySelectorAll("[data-placeholder]").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === "#" || href.includes("your-")) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert("This link is a placeholder. Add your real URL in index.html.");
    });
  }
});

/* ---------- 6. Contact form ---------- */
/*
  This form does NOT send messages yet.
  To make it work for free:
  1. Create an account at https://formspree.io and make a form.
  2. Paste your endpoint below, e.g. "https://formspree.io/f/abcdwxyz"
*/
const FORM_ENDPOINT = "https://formspree.io/f/maeolqzb"; // leave empty until you have an endpoint

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

function showStatus(text, isError) {
  status.textContent = text;
  status.classList.toggle("error", isError);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email"));

  if (!data.get("name").trim() || !emailOk || !data.get("message").trim()) {
    showStatus("Enter your name, a valid email and a message.", true);
    return;
  }
  if (!FORM_ENDPOINT) {
    showStatus("This form is not connected yet, so nothing was sent. Please use the email address on this page.", true);
    return;
  }
  try {
    showStatus("Sending...", false);
    const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("Request failed");
    form.reset();
    showStatus("Message sent. Thank you!", false);
  } catch (err) {
    showStatus("Message could not be sent. Please try again or email me directly.", true);
  }
});

/* Footer year */
document.getElementById("year").textContent = new Date().getFullYear();
