// Phase 1 & 2: Navigation active state + responsive mobile menu

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mainNav.classList.toggle("is-open", isOpen);
  };

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isCurrentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!mainNav.contains(event.target) && !navToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });
  }

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;

    let currentId = "";
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
});
