// ============================================================
// Prem — Portfolio interactions
// ============================================================
(function () {
  "use strict";

  // --- Mobile menu toggle ---
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      const open = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- Reveal on scroll ---
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // --- Active nav link via scroll spy ---
  const sections = ["about", "work", "stack", "writing", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll(".nav-link");

  function setActive(id) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // Nav background gets a subtle hairline shadow on scroll
  const nav = document.getElementById("nav");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (nav) nav.style.boxShadow = window.scrollY > 8 ? "0 1px 0 0 #e0e0e0" : "none";
        ticking = false;
      });
      ticking = true;
    }
  });

  // --- Contact form validation (demo) ---
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (form) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let valid = true;
      const fields = [
        { el: form.querySelector("#name"), test: (v) => v.trim().length > 0 },
        { el: form.querySelector("#email"), test: (v) => emailRe.test(v.trim()) },
        { el: form.querySelector("#message"), test: (v) => v.trim().length > 0 },
      ];
      fields.forEach(({ el, test }) => {
        const msg = el.parentElement.querySelector(".error-msg");
        if (!test(el.value)) {
          el.classList.add("error");
          if (msg) msg.classList.remove("hidden");
          valid = false;
        } else {
          el.classList.remove("error");
          if (msg) msg.classList.add("hidden");
        }
      });
      if (valid) {
        form.reset();
        if (success) {
          success.classList.remove("hidden");
          setTimeout(() => success.classList.add("hidden"), 4000);
        }
      }
    });
  }
})();
