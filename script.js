// ============ THEME TOGGLE (remembers choice) ============
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ============ MOBILE MENU ============
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  })
);

// ============ TYPING ANIMATION ============
const roles = ["BCA Graduate", "Python Learner", "Full Stack Developer in the making", "Problem Solver"];
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const current = roles[roleIndex];
  typingEl.textContent = current.substring(0, deleting ? charIndex-- : charIndex++);

  let delay = deleting ? 45 : 90;
  if (!deleting && charIndex > current.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex < 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; charIndex = 0; delay = 400; }
  setTimeout(type, delay);
}
type();

// ============ NAVBAR SHADOW, ACTIVE LINK, BACK-TO-TOP ============
const navbar = document.getElementById("navbar");
const toTop = document.getElementById("toTop");
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-link");

function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  toTop.classList.toggle("show", window.scrollY > 500);

  let current = "home";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll);
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ============ SCROLL REVEAL + COUNTER ============
function countUp(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const steps = 40;
  let step = 0;
  const timer = setInterval(() => {
    step++;
    el.textContent = Math.round((target * step) / steps) + suffix;
    if (step >= steps) clearInterval(timer);
  }, 30);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-target]").forEach(countUp);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ============ PROJECT FILTER ============
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// ============ CONTACT FORM VALIDATION ============
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

function setError(id, message) {
  const input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = message;
  input.parentElement.classList.toggle("invalid", Boolean(message));
  return !message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const okName = setError("name", name.length < 2 ? "Please enter your name." : "");
  const okEmail = setError("email", !emailPattern.test(email) ? "Please enter a valid email." : "");
  const okMsg = setError("message", message.length < 10 ? "Message should be at least 10 characters." : "");

  if (okName && okEmail && okMsg) {
    // No backend yet, so this opens the visitor's email app with the message filled in.
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    window.location.href = "mailto:Tarun.yr@gmail.com?subject=" + subject + "&body=" + body;
    statusEl.textContent = "Opening your email app...";
    form.reset();
  } else {
    statusEl.textContent = "";
  }
});

// ============ FOOTER YEAR ============
document.getElementById("year").textContent = new Date().getFullYear();
