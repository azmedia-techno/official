document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector("i");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  // Theme switch: default dark, persist user's choice when storage is available.
  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    root.dataset.theme = next;
    if (themeIcon) themeIcon.className = next === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    const label = next === "dark" ? "Aktifkan light mode" : "Aktifkan dark mode";
    themeToggle?.setAttribute("aria-label", label);
    themeToggle?.setAttribute("title", label);
    themeMeta?.setAttribute("content", next === "dark" ? "#0b1220" : "#ffffff");
    try { localStorage.setItem("azmt-theme", next); } catch (_) {}
  }

  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("azmt-theme") || root.dataset.theme || "dark"; } catch (_) {}
  setTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  // Footer year.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Close the responsive navbar after selecting a section.
  document.querySelectorAll("#mainNav .nav-link, #mainNav .mobile-cta").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("mainNav");
      if (nav?.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // Project horizontal controls.
  const track = document.getElementById("projectTrack");
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = track?.querySelector(".project-card");
      if (!track || !card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 20;
      const distance = card.getBoundingClientRect().width + gap;
      track.scrollBy({ left: button.dataset.scroll === "right" ? distance : -distance, behavior: "smooth" });
    });
  });

  // Active navigation state.
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  // Scroll reveal animations with AOS. Content remains visible if CDN is unavailable.
  if (window.AOS) {
    window.AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 65,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  } else {
    document.querySelectorAll("[data-aos]").forEach((element) => {
      element.removeAttribute("data-aos");
      element.style.opacity = "1";
      element.style.transform = "none";
    });
  }
});
