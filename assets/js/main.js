/* FLARE INC. — Shared utilities */

(function () {
  document.documentElement.classList.add("js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const topbar = document.querySelector(".topbar");

  if (topbar) {
    function updateTopbar() {
      topbar.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    updateTopbar();
    window.addEventListener("scroll", updateTopbar, { passive: true });
  }

  if (!sessionStorage.getItem("flare-loader-seen") && !reducedMotion) {
    const loader = document.createElement("div");
    loader.className = "flare-loader";
    loader.setAttribute("aria-label", "Loading Flare");
    loader.innerHTML =
      '<div class="flare-loader-mark">' +
      '<img src="./assets/images/favicon.png" alt="" />' +
      '<span>Flare Inc.</span><span class="flare-loader-line" aria-hidden="true"></span>' +
      "</div>";
    document.body.appendChild(loader);

    sessionStorage.setItem("flare-loader-seen", "true");
    window.addEventListener("load", function () {
      window.setTimeout(function () {
        loader.classList.add("is-hidden");
        window.setTimeout(function () {
          loader.remove();
        }, 500);
      }, 380);
    }, { once: true });
  }

  if (!reducedMotion) {
    document.body.classList.add("page-enter");
  }

  const yearElements = document.querySelectorAll("[data-current-year]");
  const year = new Date().getFullYear();
  yearElements.forEach(function (element) {
    element.textContent = String(year);
  });

  const revealElements = document.querySelectorAll(".reveal, .roadmap-track");
  if (!("IntersectionObserver" in window) || reducedMotion) {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  } else {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px"
    });

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  }

  if (!reducedMotion) {
    document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target === "_blank"
        ) {
          return;
        }

        const href = link.getAttribute("href");
        if (!href || href.startsWith("#")) return;

        event.preventDefault();
        document.body.classList.add("is-leaving");
        window.setTimeout(function () {
          window.location.href = href;
        }, 260);
      });
    });
  }

  document.querySelectorAll(".principle-card, .roadmap-step, .surface-panel").forEach(function (card, index) {
    card.classList.add("interactive-card");
    if (card.classList.contains("reveal") && index < 3) {
      card.setAttribute("data-delay", String((index % 3) + 1));
    }
  });

  if (window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
    document.querySelectorAll(".hero-device, .fit-preview").forEach(function (panel) {
      panel.addEventListener("pointermove", function (event) {
        const rect = panel.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        panel.style.setProperty("--pointer-x", String(x));
        panel.style.setProperty("--pointer-y", String(y));
        if (panel.classList.contains("hero-device")) {
          panel.style.transform = "rotateY(" + (x * 3 - 2) + "deg) rotateX(" + (y * -2) + "deg)";
        }
      });
      panel.addEventListener("pointerleave", function () {
        panel.style.removeProperty("--pointer-x");
        panel.style.removeProperty("--pointer-y");
        panel.style.removeProperty("transform");
      });
    });
  }
})();
