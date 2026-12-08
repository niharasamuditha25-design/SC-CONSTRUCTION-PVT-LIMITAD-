(() => {
  "use strict";

  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const detailBtns = document.querySelectorAll(".project-detail-btn");

  const projectModal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalScope = document.getElementById("modalScope");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalQuoteBtn = document.getElementById("modalQuoteBtn");

  const copyBtns = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("toast");

  const areaRange = document.getElementById("areaRange");
  const areaValue = document.getElementById("areaValue");
  const quoteForm = document.getElementById("quoteForm");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const formFeedback = document.getElementById("formFeedback");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // Sticky header shadow + active nav link on scroll
  function handleScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile drawer controls
  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle("open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => setDrawerOpen(true));
  }
  if (drawerClose) {
    drawerClose.addEventListener("click", () => setDrawerOpen(false));
  }
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) {
        setDrawerOpen(false);
      }
    });
  }
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Portfolio category filter
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Project specifications modal
  function openModal(btn) {
    if (!projectModal) return;
    const { title, category, image, scope, highlights } = btn.dataset;
    if (modalTitle) modalTitle.textContent = title || "";
    if (modalCategory) modalCategory.textContent = category || "";
    if (modalImage) {
      modalImage.src = image || "";
      modalImage.alt = title || "Project preview";
    }
    if (modalScope) modalScope.textContent = scope || "";

    if (modalHighlights) {
      modalHighlights.innerHTML = "";
      (highlights || "")
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean)
        .forEach((item) => {
          const badge = document.createElement("span");
          badge.textContent = item;
          modalHighlights.appendChild(badge);
        });
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  detailBtns.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeModal();
    });
  }
  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener("click", () => {
      const selectedTitle = modalTitle ? modalTitle.textContent : "";
      closeModal();
      const notesField = document.getElementById("projectNotes");
      if (notesField && selectedTitle) {
        notesField.value = `Interested in a project similar to: ${selectedTitle}`;
      }
    });
  }

  // Close overlays on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeModal();
    }
  });

  // Copy phone number buttons
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const number = btn.dataset.copy;
      if (!number) return;
      try {
        await navigator.clipboard.writeText(number);
        showToast(`Copied ${number} to clipboard`);
      } catch {
        showToast(`Call us at ${number}`);
      }
    });
  });

  // Area slider formatting
  if (areaRange && areaValue) {
    const updateAreaText = () => {
      const val = Number(areaRange.value);
      areaValue.textContent = `${val.toLocaleString()}${val >= 10000 ? "+" : ""} sq. ft.`;
    };
    areaRange.addEventListener("input", updateAreaText);
    updateAreaText();
  }

  // Form helpers
  function getFormData() {
    const name = document.getElementById("clientName")?.value.trim() || "";
    const phone = document.getElementById("clientPhone")?.value.trim() || "";
    const type = document.getElementById("projectType")?.value || "Construction Inquiry";
    const location = document.getElementById("projectLocation")?.value.trim() || "Not specified";
    const area = areaValue?.textContent || "Not specified";
    const notes = document.getElementById("projectNotes")?.value.trim() || "No additional notes";
    return { name, phone, type, location, area, notes };
  }

  function validateForm(data) {
    if (!data.name) {
      return "Please enter your name.";
    }
    if (!data.phone || data.phone.replace(/\D/g, "").length < 9) {
      return "Please enter a valid contact phone number.";
    }
    return "";
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormData();
      const err = validateForm(data);

      if (err) {
        formFeedback.textContent = err;
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = `Thank you, ${data.name}! Your inquiry for ${data.type} (${data.area}) is prepared. You may also call 076 037 4054 directly for immediate assistance.`;
      formFeedback.className = "form-feedback success";
      showToast("Inquiry ready! Call or WhatsApp 076 037 4054 anytime.");
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const data = getFormData();
      const err = validateForm(data);
      if (err) {
        formFeedback.textContent = err;
        formFeedback.className = "form-feedback error";
        return;
      }

      const message = [
        "Hello SC CONSTRUCTION (PVT) LTD.,",
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Project: ${data.type}`,
        `Location: ${data.location}`,
        `Approx. Area: ${data.area}`,
        `Notes: ${data.notes}`
      ].join("\n");

      const waUrl = `https://wa.me/94760374054?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      formFeedback.textContent = "Opening WhatsApp chat with SC CONSTRUCTION (PVT) LTD. (076 037 4054)...";
      formFeedback.className = "form-feedback success";
    });
  }
})();
