/* ==========================================================================
   Personal Portfolio Website — Prachi Kumari
   Vanilla JavaScript (no frameworks or external libraries)
   Features:
   1. Automatic current copyright year in the footer
   2. Responsive mobile navigation toggle (Escape key & outside-click close)
   3. Header border state and scroll-to-top button visibility on scroll
   4. Active navigation link highlighting (including top/bottom edge cases)
   5. Subtle section reveal (respecting prefers-reduced-motion)
   6. Copy-email button with accessible status feedback
   7. Friendly notice for clearly marked placeholder links
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const currentYearEl = document.getElementById("current-year");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const placeholderLinks = document.querySelectorAll("[data-placeholder-link='true']");
  const placeholderNotice = document.getElementById("placeholder-notice");

  /* 1. Automatic Footer Year
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    siteNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* 3. Scroll-Dependent UI & Active Navigation Highlight
     ------------------------------------------------------------------------ */
  function setActiveNavLink(activeId) {
    if (!activeId) return;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateScrollUI() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    if (scrollTopBtn) {
      scrollTopBtn.hidden = scrollY < 320;
    }

    // Edge cases: highlight Home at the top and Contact at the bottom
    if (scrollY < 80) {
      setActiveNavLink("home");
      return;
    }

    const atBottom =
      window.innerHeight + Math.ceil(scrollY) >=
      document.documentElement.scrollHeight - 4;
    if (atBottom && sections.length > 0) {
      setActiveNavLink(sections[sections.length - 1].getAttribute("id"));
    }
  }

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0 && navLinks.length > 0) {
    // Only observe sections that correspond to a link in the primary navbar
    const navTargetIds = new Set(
      Array.from(navLinks, (link) => link.getAttribute("href").replace("#", ""))
    );

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          if (navTargetIds.has(id)) {
            setActiveNavLink(id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      if (navTargetIds.has(section.getAttribute("id"))) {
        navObserver.observe(section);
      }
    });
  }

  /* 4. Subtle Section Reveal (Respecting Reduced Motion)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".section .container, .languages-strip .container"
    );

    revealTargets.forEach((el) => el.classList.add("reveal-item"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* 5. Copy Email Button (with Graceful Fallback)
     ------------------------------------------------------------------------ */
  let copyTimer = null;

  function showCopyMessage(message) {
    if (!copyFeedback) return;
    copyFeedback.textContent = message;
    copyFeedback.hidden = false;

    if (copyTimer) {
      window.clearTimeout(copyTimer);
    }

    copyTimer = window.setTimeout(() => {
      copyFeedback.hidden = true;
    }, 4000);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email");
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showCopyMessage(`Copied ${email} to clipboard.`);
        } else {
          // Fallback for local file:// contexts without Clipboard API permission
          const tempInput = document.createElement("textarea");
          tempInput.value = email;
          tempInput.setAttribute("readonly", "");
          tempInput.style.position = "absolute";
          tempInput.style.left = "-9999px";
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
          showCopyMessage(`Copied ${email} to clipboard.`);
        }
      } catch (err) {
        showCopyMessage(`Please copy manually: ${email}`);
      }
    });
  }

  /* 6. Friendly Handling for Unconfigured Placeholder Links
     ------------------------------------------------------------------------ */
  let noticeTimer = null;

  function showPlaceholderNotice(label) {
    if (!placeholderNotice) return;

    placeholderNotice.textContent = `${label} has not been added yet. Update the href in index.html once it is available.`;
    placeholderNotice.hidden = false;

    if (noticeTimer) {
      window.clearTimeout(noticeTimer);
    }

    noticeTimer = window.setTimeout(() => {
      placeholderNotice.hidden = true;
    }, 5500);
  }

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.getAttribute("data-placeholder-label") || "This link";
      showPlaceholderNotice(label);
    });
  });
});
