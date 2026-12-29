// Turn on scroll animations only when JavaScript runs
document.documentElement.classList.add("js");

// 1. Typing effect for my roles
const roles = ["CSE Student", "Web Developer", "Content Creator"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = roles[0].length, deleting = true;

function typeLoop() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);

  if (deleting) {
    charIndex--;
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  } else {
    charIndex++;
    if (charIndex === roles[roleIndex].length + 1) { deleting = true; setTimeout(typeLoop, 1400); return; }
  }
  setTimeout(typeLoop, deleting ? 50 : 100);
}
setTimeout(typeLoop, 1500);

// 2. Dark / light mode (remembered in the browser)
const themeBtn = document.getElementById("theme");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.innerHTML = "&#9728;";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  themeBtn.innerHTML = dark ? "&#9728;" : "&#9790;";
});

// 3. Mobile menu
const menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// 4. Fade sections in when they scroll into view
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 5. Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
