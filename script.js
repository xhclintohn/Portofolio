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

// 3D cube: spins on its own, drag to spin it yourself (mouse and touch)
var cube = document.getElementById("cube");
var cubeScene = document.getElementById("cubeScene");
if (cube && cubeScene) {
  var rotX = -18, rotY = 0, dragging = false, lastX = 0, lastY = 0, speed = 0.35;
  function applyRot() { cube.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)"; }
  (function tick() {
    if (!dragging) { rotY += speed; applyRot(); }
    requestAnimationFrame(tick);
  })();
  // Hovering the cube speeds it up, leaving it slows it back down
  cubeScene.addEventListener("pointerenter", function () { speed = 1.4; });
  cubeScene.addEventListener("pointerleave", function () { speed = 0.35; });
  cubeScene.addEventListener("pointerdown", function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    cubeScene.setPointerCapture(e.pointerId);
  });
  cubeScene.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.5;
    rotX -= (e.clientY - lastY) * 0.5;
    rotX = Math.max(-80, Math.min(80, rotX));
    lastX = e.clientX; lastY = e.clientY;
    applyRot();
  });
  function endDrag() { dragging = false; }
  cubeScene.addEventListener("pointerup", endDrag);
  cubeScene.addEventListener("pointercancel", endDrag);
}

// Copy email: the button itself turns into "Copied", then back to "Copy"
var copyBtn = document.getElementById("copyEmail");
var copyNote = document.getElementById("copyNote");
if (copyBtn) {
  var copyTimer = null;
  copyBtn.addEventListener("click", function () {
    var email = "rtxclinton@gmail.com";
    function showCopied() {
      copyBtn.textContent = "Copied";
      copyBtn.classList.add("copied");
      if (copyNote) copyNote.textContent = "Email copied";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("copied");
        if (copyNote) copyNote.textContent = "";
      }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied, function () { copyNote.textContent = email; });
    } else {
      copyNote.textContent = email;
    }
  });
}
