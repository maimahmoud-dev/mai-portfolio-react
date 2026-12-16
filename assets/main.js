(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* header background after scrolling */
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* reveal on scroll, with a safety net so nothing can stay hidden */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reveals.length && "IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("anim");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    reveals.forEach(function (el) { io.observe(el); });
    /* safety net: never let content above the fold stay hidden */
    window.setTimeout(function () {
      reveals.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.1) {
          el.classList.add("in");
        }
      });
    }, 1200);
    /* if the observer never fired at all, show everything */
    window.setTimeout(function () {
      if (!document.querySelector(".anim .reveal.in")) {
        reveals.forEach(function (el) { el.classList.add("in"); });
      }
    }, 3000);
  }

  /* rotating role line */
  var roleEl = document.getElementById("role");
  var roles = [
    "a WordPress Developer",
    "a CS-Cart Developer",
    "an E-commerce Builder",
    "a Programming Instructor"
  ];
  if (roleEl && !reduceMotion && roles.length > 1) {
    var i = 0;
    window.setInterval(function () {
      if (document.hidden) return;
      i = (i + 1) % roles.length;
      roleEl.classList.add("out");
      window.setTimeout(function () {
        roleEl.textContent = roles[i];
        roleEl.classList.remove("out");
      }, 300);
    }, 2800);
  }
})();
