import common from "../i18n/Common.json";
import { setupMarketingMetrics } from "../lib/marketing";
import { captureAttribution } from "../lib/attribution";
import {
  CONSENT_EVENT,
  clearConsent,
  readConsent,
  writeConsent,
} from "../lib/consent";
import { loadGA, trackGA } from "../lib/ga";
import { suggestLocale } from "../lib/locale-suggestion";

document.addEventListener("DOMContentLoaded", () => {
  captureAttribution();
  const trackCta = setupMarketingMetrics();
  suggestLocale();

  document.querySelectorAll("[data-video]").forEach((card) => {
    card.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link || event.defaultPrevented) return;
      const inline =
        link.hasAttribute("data-player") &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey;
      if (readConsent() === "granted")
        trackGA(inline ? "video_player_request" : "video_link_click", {
          video_key: card.dataset.video,
          locale: document.documentElement.lang,
          placement: link.hasAttribute("data-chapter")
            ? "chapter"
            : inline
              ? "poster"
              : "watch",
          page_path: location.pathname,
        });
      if (!inline) return;
      event.preventDefault();
      const iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        card.dataset.ytId +
        "?autoplay=1";
      iframe.title = card.dataset.ytTitle;
      iframe.className = "absolute inset-0 h-full w-full";
      iframe.allow =
        "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      link.replaceWith(iframe);
      iframe.focus();
    });
  });

  // Analytics consent banner + Google Analytics (gtag) loading. Shares the
  // localStorage key with the console's React banner, so a choice made on
  // either surface carries over. GA only loads once consent is granted.
  const setupCookieConsent = () => {
    const banner = document.getElementById("cookie-consent");

    const applyGA = () => {
      if (readConsent() === "granted") loadGA(window.__CS_GA_ID);
    };

    if (readConsent() === null) {
      banner?.classList.remove("hidden");
    } else {
      applyGA();
    }

    banner?.querySelectorAll(".cookie-consent-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        writeConsent(btn.dataset.consent === "granted" ? "granted" : "denied");
        banner.classList.add("hidden");
        applyGA();
      });
    });

    // Footer "Cookie preferences" link clears the choice and re-shows the banner.
    document.querySelectorAll(".cookie-preferences-link").forEach((link) => {
      link.addEventListener("click", () => {
        clearConsent();
        banner?.classList.remove("hidden");
      });
    });

    window.addEventListener(CONSENT_EVENT, applyGA);
  };

  const setupMarketingCtaTracking = () => {
    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || readConsent() !== "granted") return;

      const destination = new URL(link.href, window.location.origin);
      if (destination.origin !== window.location.origin) return;
      if (!destination.pathname.startsWith("/dash")) return;

      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const locale = /^(ar|de|es|fr|it|ja|ko|pt|zh)$/.test(pathParts[0])
        ? pathParts.shift()
        : "en";
      const subjectType = destination.pathname.startsWith("/dash/routes")
        ? "route"
        : destination.pathname.startsWith("/dash/worlds")
          ? "world"
          : destination.pathname.startsWith("/dash/maps")
            ? "map"
            : destination.pathname.startsWith("/dash/dioramas")
              ? "diorama"
              : destination.pathname.startsWith("/dash/photos")
                ? "photo"
                : "dashboard";

      trackCta(subjectType);
      trackGA("marketing_cta_click", {
        source_path: window.location.pathname,
        destination: `${destination.pathname}${destination.search}`,
        content_cluster: pathParts[0] || "home",
        locale,
        subject_type: subjectType,
        style: destination.searchParams.get("style") || undefined,
      });
    });
  };

  // Theme toggle handler
  const setupThemeToggle = () => {
    const toggles = document.querySelectorAll(".theme-toggle");
    toggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const isDark = document.documentElement.classList.contains("dark");
        if (isDark) {
          document.documentElement.classList.remove("dark");
          localStorage.setItem("theme", "light");
        } else {
          document.documentElement.classList.add("dark");
          localStorage.setItem("theme", "dark");
        }
      });
    });
  };

  const setupHeaderMenus = () => {
    const menu = document.querySelector("#mobile-navigation");
    const locale = document.querySelector(".locale-dropdown-btn");
    const languages = document.querySelector("#site-languages");
    if (!menu || !locale || !languages) return;

    function showLanguages(open) {
      languages.classList.toggle("hidden", !open);
      locale.setAttribute("aria-expanded", String(open));
    }
    locale.addEventListener("click", () => {
      menu.open = false;
      showLanguages(languages.classList.contains("hidden"));
    });
    function dismissOutside(event) {
      if (!menu.contains(event.target)) menu.open = false;
      if (!locale.contains(event.target) && !languages.contains(event.target))
        showLanguages(false);
    }
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) menu.open = false;
    });
    document.addEventListener("click", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      } else if (!languages.classList.contains("hidden")) {
        showLanguages(false);
        locale.focus();
      }
    });
    window.matchMedia("(min-width: 48rem)").addEventListener("change", () => {
      menu.open = false;
      showLanguages(false);
    });
  };

  const setupImageComparisons = () => {
    document
      .querySelectorAll("[data-image-comparison]")
      .forEach((comparison) => {
        const slider = comparison.querySelector(
          "[data-image-comparison-slider]",
        );
        if (!slider) return;

        const updatePosition = () => {
          comparison.style.setProperty(
            "--comparison-position",
            `${slider.value}%`,
          );
        };

        slider.addEventListener("input", updatePosition);
        updatePosition();
      });
  };

  const setupMarketingLightbox = () => {
    const triggers = document.querySelectorAll(
      "[data-marketing-lightbox-trigger]",
    );
    if (triggers.length === 0) return;

    const lightbox = document.createElement("div");
    lightbox.className =
      "fixed inset-0 z-50 hidden items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-10";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    const labels = common[document.documentElement.lang];
    lightbox.setAttribute("aria-label", labels.preview);
    lightbox.innerHTML = `
      <button type="button" class="absolute inset-0 h-full w-full cursor-zoom-out" data-marketing-lightbox-close></button>
      <button type="button" class="absolute top-4 end-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 sm:top-6 sm:end-6" data-marketing-lightbox-close>
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <figure class="relative z-10 flex max-h-full max-w-full flex-col items-center gap-3">
        <img data-marketing-lightbox-image src="" alt="" class="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl" />
        <figcaption data-marketing-lightbox-caption class="max-w-3xl text-center text-sm text-white/80"></figcaption>
      </figure>
    `;
    lightbox
      .querySelectorAll("[data-marketing-lightbox-close]")
      .forEach((el) => el.setAttribute("aria-label", labels.close));
    document.body.appendChild(lightbox);

    const image = lightbox.querySelector("[data-marketing-lightbox-image]");
    const caption = lightbox.querySelector("[data-marketing-lightbox-caption]");
    let previousActiveElement = null;

    const openLightbox = ({ src, alt, captionText }) => {
      previousActiveElement = document.activeElement;
      image.src = src;
      image.alt = alt || "";
      caption.textContent = captionText || "";
      caption.classList.toggle("hidden", !captionText);
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      image.src = "";
      image.alt = "";
      caption.textContent = "";
      document.body.style.overflow = "";

      if (previousActiveElement?.focus) previousActiveElement.focus();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openLightbox({
          src: trigger.dataset.src,
          alt: trigger.dataset.alt,
          captionText: trigger.dataset.caption,
        });
      });
    });

    lightbox
      .querySelectorAll("[data-marketing-lightbox-close]")
      .forEach((closeTrigger) => {
        closeTrigger.addEventListener("click", closeLightbox);
      });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
        closeLightbox();
      }
    });
  };

  const setupGuidesSearch = () => {
    const root = document.querySelector("[data-guides-search-root]");
    if (!root) return;

    const input = root.querySelector("[data-guides-search-input]");
    const emptyState = root.querySelector("[data-guides-search-empty]");
    const items = Array.from(
      root.querySelectorAll("[data-guides-search-item]"),
    );
    const sections = Array.from(
      root.querySelectorAll("[data-guides-search-section]"),
    );
    if (!input || items.length === 0) return;

    const normalize = (value) => value.toString().trim().toLowerCase();

    const updateResults = () => {
      const query = normalize(input.value);
      let visibleCount = 0;

      items.forEach((item) => {
        const text = normalize(
          item.dataset.guidesSearchText || item.textContent,
        );
        const isVisible = query.length === 0 || text.includes(query);
        item.classList.toggle("hidden", !isVisible);
        if (isVisible) visibleCount += 1;
      });

      sections.forEach((section) => {
        const hasVisibleItem = Array.from(
          section.querySelectorAll("[data-guides-search-item]"),
        ).some((item) => !item.classList.contains("hidden"));
        section.classList.toggle("hidden", query.length > 0 && !hasVisibleItem);
      });

      emptyState?.classList.toggle(
        "hidden",
        query.length === 0 || visibleCount > 0,
      );
    };

    input.addEventListener("input", updateResults);
    updateResults();
  };

  // FAQ Details toggle micro-animations (optional, browser handles details nicely)
  document.querySelectorAll("[data-city-views]").forEach((card) => {
    const controls = card.querySelector("[data-angle-controls]");
    const trigger = card.querySelector("[data-marketing-lightbox-trigger]");
    const image = trigger.querySelector("img");
    const folder = new URL(".", image.src);
    let displayed = 0;
    let angle = 0;
    controls.classList.replace("hidden", "flex");
    controls.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => {
        angle = (angle + Number(button.dataset.step) + 8) % 8;
        const requested = angle;
        const next = new Image();
        next.onload = () => {
          if (angle !== requested) return;
          displayed = requested;
          image.src = next.src;
          trigger.dataset.src = next.src;
          controls.querySelector("output").textContent = `${angle + 1} / 8`;
        };
        next.onerror = () => {
          if (angle === requested) angle = displayed;
        };
        next.src = new URL(`${requested}.webp`, folder).href;
      });
    });
  });

  setupThemeToggle();
  setupHeaderMenus();
  setupCookieConsent();
  setupMarketingCtaTracking();
  setupImageComparisons();
  setupMarketingLightbox();
  setupGuidesSearch();
});
