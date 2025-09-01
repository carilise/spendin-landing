const components = {
  header: "components/header.html",
  heroSection: "components/heroSection.html",
  "benefit-v1": "components/benefits1.html",
  "benefit-v2": "components/benefits2.html",
  "how-it-works-v1": "components/howItWork.html",
  "how-it-works-v2": "components/howItWork2.html",
  "success-stories": "components/success_stories.html",
  testimonials: "components/testimonials.html",
  pricing: "components/pricing.html",
  "call-to-action": "components/callToAction.html",
  footer: "components/footer.html",
};

Object.entries(components).forEach(([id, path]) => {
  fetch(path)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;
    });
});

// gerer le nav
document.addEventListener("DOMContentLoaded", () => {
  // Dropdowns
  document.querySelectorAll("[data-dropdown]").forEach((drop) => {
    const trigger = drop.querySelector("[data-toggle]");
    const menu = drop.querySelector(".dropdown-menu");

    drop.addEventListener("mouseenter", () =>
      menu.classList.add("visible", "opacity-100")
    );
    drop.addEventListener("mouseleave", () =>
      menu.classList.remove("visible", "opacity-100")
    );
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      mobileMenu.classList.toggle("flex");
    });
  }

  // Buttons visibility fix
  const header = document.getElementById("main-header");
  const buttons = document.getElementById("header-buttons");

  if (header && buttons) {
    header.classList.add("z-50");
    buttons.classList.remove("hidden");
    buttons.classList.add("flex");
  }
});

// aos annimation

AOS.init({
  duration: 1000, // durée de l'animation
  once: true, // ne s'anime qu'une fois
  easing: "ease-out-cubic",
});

//menu
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const scrollBar = document.getElementById("scroll-progress");

  // Ouvrir le menu
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.remove("-translate-x-full");
    });
  }

  // Fermer le menu
  if (menuClose && mobileMenu) {
    menuClose.addEventListener("click", () => {
      mobileMenu.classList.add("-translate-x-full");
    });
  }

  // Barre de progression scroll
  if (scrollBar) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollY / docHeight) * 100;
      scrollBar.style.width = `${progress}%`;
    });
  }

  window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.scrollToSection = function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      if (mobileMenu) mobileMenu.classList.add("-translate-x-full");
    }
  };
});
