// Year, mobile menu, header shadow
document.getElementById("year").textContent = new Date().getFullYear();
var btn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); });
  });
}
var header = document.getElementById("siteHeader");
window.addEventListener("scroll", function () {
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

// Reveal on scroll
var revealEls = document.querySelectorAll(".reveal");
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(function (el) { revealObserver.observe(el); });

// Count-up stats
function animateCount(el) {
  var target = parseInt(el.getAttribute("data-target"), 10);
  var start = null;
  var duration = 1400;
  function step(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / duration, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var countObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { animateCount(e.target); countObserver.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".count").forEach(function (el) { countObserver.observe(el); });

// Skill bars
var barObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      var fill = e.target.querySelector(".fill");
      if (fill) fill.style.width = fill.getAttribute("data-width") + "%";
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".skill").forEach(function (el) { barObserver.observe(el); });

// Rotating role text
var roles = ["Backend Developer", "API Builder", "WhatsApp Bot Developer", "M-PESA Payments Developer"];
var roleEl = document.getElementById("typedRole");
var roleIndex = 0;
if (roleEl) {
  setInterval(function () {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEl.style.opacity = 0;
    setTimeout(function () {
      roleEl.textContent = roles[roleIndex];
      roleEl.style.opacity = 1;
    }, 250);
  }, 2600);
}

// Terminal typing line
var termLines = ["pm2 restart toxic-md", "curl apis.nyxtechs.net/api/play", "git push origin main"];
var termEl = document.getElementById("termTyped");
var termIndex = 0, charIndex = 0, deleting = false;
function typeTerm() {
  if (!termEl) return;
  var line = termLines[termIndex];
  if (!deleting) {
    charIndex++;
    termEl.textContent = line.slice(0, charIndex);
    if (charIndex === line.length) { deleting = true; setTimeout(typeTerm, 1800); return; }
    setTimeout(typeTerm, 70);
  } else {
    charIndex--;
    termEl.textContent = line.slice(0, charIndex);
    if (charIndex === 0) { deleting = false; termIndex = (termIndex + 1) % termLines.length; setTimeout(typeTerm, 400); return; }
    setTimeout(typeTerm, 30);
  }
}
typeTerm();
