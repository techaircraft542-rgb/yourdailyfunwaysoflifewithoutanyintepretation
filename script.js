// Reveal animations and slow-navigation feedback (no tracking or URL overrides).
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.remove("no-js");

  // Scroll-in reveal animation
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // Slow-navigation double-tap guard
  const ctaLink = document.querySelector('[data-cta="hero"]');
  const ctaStatus = document.querySelector(".cta-status");
  if (!ctaLink) return;

  let isNavigating = false;
  let retryTimer = null;

  ctaLink.addEventListener("click", (e) => {
    if (isNavigating) {
      e.preventDefault();
      return;
    }

    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      isNavigating = true;
      ctaLink.setAttribute("aria-disabled", "true");
      if (ctaStatus) ctaStatus.textContent = "";

      retryTimer = window.setTimeout(() => {
        if (document.visibilityState === "visible") {
          isNavigating = false;
          ctaLink.removeAttribute("aria-disabled");
          if (ctaStatus) {
            ctaStatus.textContent = "Still here? The page may be slow. Tap again to retry.";
          }
        }
      }, 6000);
    }
  });

  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      isNavigating = false;
      ctaLink.removeAttribute("aria-disabled");
      if (retryTimer) window.clearTimeout(retryTimer);
    }
  });
});
