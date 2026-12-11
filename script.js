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

// Reveal on scroll, staggered
var revealEls = document.querySelectorAll(".reveal");
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });
revealEls.forEach(function (el, i) {
  el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + "ms";
  revealObserver.observe(el);
});

// Count-up stats
function animateCount(el) {
  var target = parseInt(el.getAttribute("data-target"), 10);
  var start = null, duration = 1400;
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

// Card tilt on hover (desktop only)
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(900px) rotateY(" + (x * 5) + "deg) rotateX(" + (-y * 5) + "deg) translateY(-6px)";
    });
    card.addEventListener("mouseleave", function () { card.style.transform = ""; });
  });
}

// Filter + search
var cards = Array.prototype.slice.call(document.querySelectorAll("#projectGrid .card"));
var searchInput = document.getElementById("searchInput");
var resultCount = document.getElementById("resultCount");
var activeFilter = "all";
function applyFilter() {
  var q = (searchInput.value || "").toLowerCase().trim();
  var shown = 0;
  cards.forEach(function (card) {
    var okFilter = activeFilter === "all" || card.getAttribute("data-category") === activeFilter;
    var hay = (card.getAttribute("data-name") || "") + " " + (card.textContent || "");
    var okSearch = !q || hay.toLowerCase().indexOf(q) !== -1;
    var show = okFilter && okSearch;
    card.classList.toggle("hidden", !show);
    if (show) shown++;
  });
  resultCount.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
}
document.querySelectorAll(".filter-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active");
    activeFilter = b.getAttribute("data-filter");
    applyFilter();
  });
});
if (searchInput) searchInput.addEventListener("input", applyFilter);
applyFilter();

// Project details modal
var modal = document.getElementById("modal");
var modalTitle = document.getElementById("modalTitle");
var modalBody = document.getElementById("modalBody");
var modalStack = document.getElementById("modalStack");
var modalLinks = document.getElementById("modalLinks");
function openModal(card) {
  modalTitle.textContent = card.getAttribute("data-title") || "";
  modalBody.textContent = card.getAttribute("data-full") || "";
  modalStack.textContent = card.getAttribute("data-stack") || "";
  modalLinks.innerHTML = "";
  var links = (card.getAttribute("data-links") || "").split("|");
  for (var i = 0; i + 1 < links.length; i += 2) {
    var a = document.createElement("a");
    a.href = links[i + 1]; a.textContent = links[i];
    a.target = "_blank"; a.rel = "noopener";
    modalLinks.appendChild(a);
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".details-btn").forEach(function (b) {
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    openModal(b.closest(".card"));
  });
});
document.querySelectorAll(".card").forEach(function (card) {
  card.addEventListener("click", function (e) {
    if (e.target.closest("a") || e.target.closest("button")) return;
    openModal(card);
  });
});
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
