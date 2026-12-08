/* FLARE INC. — Accessible mobile navigation */

(function () {
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");

  if (toggleBtn && drawer) {
    function openMenu() {
      drawer.classList.add("is-open");
      drawer.removeAttribute("hidden");
      document.body.classList.add("menu-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMenu(returnFocus) {
      drawer.classList.remove("is-open");
      window.setTimeout(function () {
        if (!drawer.classList.contains("is-open")) {
          drawer.setAttribute("hidden", "");
        }
      }, 280);
      document.body.classList.remove("menu-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open navigation menu");
      if (returnFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener("click", function () {
      if (toggleBtn.getAttribute("aria-expanded") === "true") {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu(true);
      }
    });

    drawer.querySelectorAll(".mobile-nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!drawer.classList.contains("is-open")) return;
      if (!drawer.contains(event.target) && !toggleBtn.contains(event.target)) {
        closeMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && drawer.classList.contains("is-open")) {
        closeMenu(false);
      }
    });
  }

  const productNav = document.querySelector(".nav-desktop");
  const mobileNav = document.querySelector(".mobile-nav-list");

  if (productNav && !productNav.querySelector('a[href="./flare-fit.html"]')) {
    const productsLink = productNav.querySelector('a[href="./products.html"]');
    if (productsLink) {
      const flareFitLink = document.createElement("a");
      flareFitLink.className = "nav-link";
      flareFitLink.href = "./flare-fit.html";
      flareFitLink.textContent = "Flare Fit";
      if (window.location.pathname.endsWith("/flare-fit.html")) {
        productsLink.removeAttribute("aria-current");
        flareFitLink.setAttribute("aria-current", "page");
      }
      productsLink.insertAdjacentElement("afterend", flareFitLink);
    }
  }

  if (mobileNav && !mobileNav.querySelector('a[href="./flare-fit.html"]')) {
    const productsItem = Array.from(mobileNav.querySelectorAll("li")).find(function (item) {
      return item.querySelector('a[href="./products.html"]');
    });
    if (productsItem) {
      const item = document.createElement("li");
      item.innerHTML = '<a class="mobile-nav-link" href="./flare-fit.html">Flare Fit</a>';
      productsItem.insertAdjacentElement("afterend", item);
    }
  }

  const footerExplore = document.querySelector(".footer-links");
  if (footerExplore) {
    const flareFitItem = document.createElement("li");
    const flareFitLink = document.createElement("a");
    flareFitLink.href = "./flare-fit.html";
    flareFitLink.textContent = "Flare Fit";
    flareFitItem.appendChild(flareFitLink);
    const exploreSections = document.querySelectorAll(".footer-grid > div");
    exploreSections.forEach(function (section) {
      const heading = section.querySelector(".footer-heading");
      if (heading && heading.textContent.trim() === "Explore") {
        const list = section.querySelector(".footer-links");
        if (list && !list.querySelector('a[href="./flare-fit.html"]')) {
          list.appendChild(flareFitItem.cloneNode(true));
        }
      }
    });
  }
})();
