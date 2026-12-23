(() => {
  const root = document.documentElement;

  /* 1. Theme Toggle (Dark / Light) */
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("jv-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("jv-theme", next);
  });

  /* 2. Mobile Navigation */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* 3. Profile Photo Auto-Detection (assets/foto.jpg) */
  const photoFrame = document.getElementById("photoFrame");
  const profilePhoto = document.getElementById("profilePhoto");
  if (profilePhoto && photoFrame) {
    const markLoaded = () => {
      if (profilePhoto.naturalWidth > 0) {
        photoFrame.classList.add("has-photo");
      }
    };
    profilePhoto.addEventListener("load", markLoaded);
    profilePhoto.addEventListener("error", () => {
      photoFrame.classList.remove("has-photo");
    });
    if (profilePhoto.complete) {
      markLoaded();
    }
  }

  /* 4. Interactive Spotlight on Cards */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  /* 5. Scroll Reveal Animations */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* 6. Active Nav Link on Scroll */
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute("id") || "";
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* 7. Skill Category Filter */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* 8. Copy to Clipboard + Toast Notification */
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      const label = btn.dataset.label || "Copiado al portapapeles";
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label}: ${value}`);
      } catch {
        showToast(`Copia manualmente: ${value}`);
      }
    });
  });

  /* 9. Download PDF CV (if uploaded in assets/CV-Jared-Valerio.pdf) or Print Modern CV */
  const handleCvAction = async () => {
    const pdfPath = "assets/CV-Jared-Valerio.pdf";
    try {
      const response = await fetch(pdfPath, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = pdfPath;
        link.download = "CV-Jared-Valerio.pdf";
        link.click();
        return;
      }
    } catch {
      // Fallback to print view when running locally via file:// or when PDF is not yet added
    }
    window.print();
  };

  document.querySelectorAll(".print-cv-btn").forEach((btn) => {
    btn.addEventListener("click", handleCvAction);
  });

  /* 10. Dynamic Year */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
