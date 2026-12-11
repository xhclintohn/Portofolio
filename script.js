// Simplefolio, adapted for xhclinton.
// Plain JS, no libraries: reveal on scroll, a small tilt on the
// project images, and the footer year.

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal things as you scroll down, like ScrollReveal in the template
var hiddenItems = document.querySelectorAll(".load-hidden");
var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
hiddenItems.forEach(function (item) {
  observer.observe(item);
});

// Small tilt on the project images, like vanilla-tilt in the template
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".js-tilt").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var rect = el.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform =
        "perspective(800px) rotateY(" + x * 4 + "deg) rotateX(" + -y * 4 + "deg)";
    });
    el.addEventListener("mouseleave", function () {
      el.style.transform = "";
    });
  });
}
