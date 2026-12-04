(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Theme switcher
  const savedTheme = localStorage.getItem("abolfazl-theme");
  if (savedTheme && ["mint", "violet", "amber"].includes(savedTheme)) {
    document.documentElement.dataset.theme = savedTheme;
  }
  function syncThemeButtons() {
    $$("[data-theme-choice]").forEach(button => {
      button.classList.toggle("active", button.dataset.themeChoice === document.documentElement.dataset.theme);
    });
  }
  $$("[data-theme-choice]").forEach(button => button.addEventListener("click", () => {
    const theme = button.dataset.themeChoice;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("abolfazl-theme", theme);
    syncThemeButtons();
    toast("تم رنگی تغییر کرد");
  }));
  syncThemeButtons();

  // Mobile navigation
  const menuToggle = $("#menu-toggle");
  const navMenu = $("#nav-menu");
  menuToggle?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav-menu a").forEach(link => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  // Reading progress and current year
  const progress = $("#reading-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
  $("#year").textContent = new Date().getFullYear();

  // Subtle role rotation
  const roles = ["علاقه‌مند به توسعه وب و طراحی رابط کاربری", "دانشجوی کامپیوتر و مشتاق یادگیری", "علاقه‌مند به پایتون، ++C و حل مسئله"];
  const role = $("#role-text");
  let roleIndex = 0;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      role.classList.add("role-fade");
      setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        role.textContent = roles[roleIndex];
        role.classList.remove("role-fade");
      }, 220);
    }, 3600);
  }

  // Reveal on scroll
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));

  // Skill filter
  $$(".filter-btn").forEach(button => button.addEventListener("click", () => {
    $$(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
    $$(".skill-card").forEach(card => {
      const show = button.dataset.filter === "all" || card.dataset.category === button.dataset.filter;
      card.classList.toggle("is-hidden", !show);
    });
  }));

  // Project detail modal
  const modal = $("#project-modal");
  const modalTitle = $("#modal-title");
  const modalRole = $("#modal-role");
  const modalDescription = $("#modal-description");
  const modalTags = $("#modal-tags");
  let previousFocus = null;
  function openProject(card) {
    previousFocus = document.activeElement;
    modalTitle.textContent = card.dataset.title || "پروژه";
    modalRole.textContent = card.dataset.role || "";
    modalDescription.textContent = card.dataset.description || "";
    modalTags.replaceChildren();
    (card.dataset.stack || "").split(",").map(tag => tag.trim()).filter(Boolean).forEach(tag => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      modalTags.append(chip);
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    $("#modal-close").focus();
  }
  function closeProject() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    previousFocus?.focus();
  }
  $$(".project-card").forEach(card => {
    card.addEventListener("click", () => openProject(card));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject(card);
      }
    });
  });
  $("#modal-close").addEventListener("click", closeProject);
  modal.addEventListener("click", event => { if (event.target === modal) closeProject(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
  });

  // Small toast
  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2100);
  }
  window.portfolioToast = toast;

  // PWA service worker; relative path works on GitHub project pages too.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    });
  }
})();