// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Preloader with percentage counter
var preloader = document.getElementById("preloader");
var preCount = document.getElementById("preCount");
var progress = 0;
var preTimer = setInterval(function () {
  progress += Math.floor(Math.random() * 12) + 4;
  if (progress >= 100) {
    progress = 100;
    clearInterval(preTimer);
    preCount.textContent = "100";
    setTimeout(function () { preloader.classList.add("done"); }, 200);
  } else {
    preCount.textContent = progress;
  }
}, 90);

// Page switching with preloader on every nav click
var pages = {
  home: document.getElementById("page-home"),
  about: document.getElementById("page-about"),
  projects: document.getElementById("page-projects"),
  achievements: document.getElementById("page-achievements"),
  contact: document.getElementById("page-contact")
};
var links = document.querySelectorAll(".pill-link");
var current = "home";
function showPage(name) {
  if (name === current) return;
  current = name;
  Object.keys(pages).forEach(function (k) { pages[k].classList.toggle("active", k === name); });
  links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("data-page") === name); });
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}
links.forEach(function (link) {
  link.addEventListener("click", function () {
    var name = link.getAttribute("data-page");
    if (name === current) return;
    // black loading overlay, like the reference
    preloader.classList.remove("done");
    progress = 0;
    preCount.textContent = "0";
    var t = setInterval(function () {
      progress += Math.floor(Math.random() * 16) + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(t);
        preCount.textContent = "100";
        showPage(name);
        setTimeout(function () { preloader.classList.add("done"); }, 150);
      } else {
        preCount.textContent = progress;
      }
    }, 60);
  });
});

// Hero card 3D tilt on mouse move (desktop only)
var heroCard = document.getElementById("heroCard");
if (heroCard && window.matchMedia("(hover: hover)").matches) {
  var heroVisual = heroCard.parentElement;
  heroVisual.addEventListener("mousemove", function (e) {
    var r = heroCard.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    heroCard.style.transform = "rotateY(" + (x * 12) + "deg) rotateX(" + (-y * 10) + "deg)";
  });
  heroVisual.addEventListener("mouseleave", function () { heroCard.style.transform = ""; });
}

// Copy email
var copyBtn = document.getElementById("copyEmail");
var copyNote = document.getElementById("copyNote");
if (copyBtn) {
  copyBtn.addEventListener("click", function () {
    var email = "rtxclinton@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        copyNote.textContent = "Email copied";
      }, function () { copyNote.textContent = email; });
    } else {
      copyNote.textContent = email;
    }
  });
}
