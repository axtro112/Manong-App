// Bilingual content switcher (EN/Fil)
const I18N = {
  en: {
    hero_kicker: "Meet a new commuter app",
    nav_home: "Home",
    nav_about: "About",
    nav_contact: "Contact",
    hero_title: "We Make Your Commute Easier.",
    hero_lead: "MANONG — Your Everyday Commute Companion",
    hero_support: "Explore routes, check fares, and use familiar landmarks to travel across the Philippines with confidence.",
    cta_primary: "Get Updates",
    cta_secondary: "Learn more",
    mission_title: "Our Mission",
    mission_body: "To develop an accessible and user-friendly commuter assistance platform that helps Filipinos navigate public transportation with greater ease and confidence. Manong aims to simplify access to transportation information, assist commuters in understanding available routes and fares, and provide practical guidance for making informed travel decisions.",
    vision_title: "Our Vision",
    vision_body: "To become a trusted digital commuting companion for Filipinos by making public transportation information more accessible, understandable, and convenient. Manong envisions a future where commuters can confidently explore unfamiliar destinations, understand their transportation options, and experience a simpler and more informed commuting journey throughout the Philippines.",
    how_it_works: "How it works",
    step1_title: "Pin by landmark",
    step1_body: "Choose a familiar landmark near your destination to get oriented faster.",
    step2_title: "See minimum fare",
    step2_body: "Preview the minimum fare so you can plan your budget.",
    step3_title: "Rate & share routes",
    step3_body: "Help the community by rating routes or suggesting better ones.",
    map_controls: "Map controls",
    map_zoom_in: "Zoom in",
    map_zoom_out: "Zoom out",
    map_reset_view: "Reset map view",
    map_reset: "Reset",
    map_title: "Example shared route map",
    map_description: "A blue route connects two location markers through a neighborhood.",
    map_start: "Route start",
    map_destination: "Route destination",
    map_instructions: "Drag to pan, use + or − to zoom, or select a marker.",
    map_start_selected: "Route start selected.",
    map_destination_selected: "Route destination selected.",
    map_zoom_changed: "Map zoom changed.",
    map_view_reset: "Map view reset.",
    fare_preview: "Fare Preview (placeholder)",
    route_rating: "Route Rating (placeholder)",
    map_placeholder: "Map Placeholder",
    about_title: "About Manong App",
    about_intro: "We’re building a commuter helper for clear, landmark-based directions, transparent fares, and a constructive route community.",
    about_who: "Who it’s for",
    about_who_body: "Anyone commuting in Philippine cities — jeepney, bus, rail, tricycle — who prefers landmarks over street names.",
    about_fare: "Why fares matter",
    about_fare_body: "Knowing the minimum fare upfront helps commuters plan and avoid surprises.",
    about_comm: "Community guidelines",
    about_comm_body: "Constructive, respectful route sharing. Moderation will keep spam and unsafe content out.",
    roadmap: "Roadmap (high-level)",
    roadmap_body: "Phase 1: core app & data • Phase 2: fare coverage expansion • Phase 3: community tools.",
    contact_title: "Contact Us",
    contact_intro: "Questions, feedback, or partnership ideas? Send a note below.",
    form_name: "Name",
    form_email: "Email",
    form_message: "Message",
    form_send: "Send",
    faq_title: "Frequently asked questions",
    faq_q1: "Is the fare shown final?",
    faq_a1: "No. The site shows a minimum fare estimate for guidance only.",
    faq_q2: "Does it work without internet?",
    faq_a2: "Not yet. Offline support is planned.",
    faq_q3: "Can I add my own route?",
    faq_a3: "Yes, community route sharing is part of the roadmap.",
    faq_q4: "Will there be safety features?",
    faq_a4: "Yes. We plan to flag unsafe segments and highlight safer alternatives.",
    faq_q5: "What cities will be supported first?",
    faq_a5: "We are prioritizing major PH metros, with broader coverage to follow.",
    footer_privacy: "Privacy",
    footer_rights: "All rights reserved."
  },
  fil: {
    hero_kicker: "Kilalanin ang bagong commuter app",
    nav_home: "Home",
    nav_about: "Tungkol",
    nav_contact: "Kontak",
    hero_title: "Pinapadali Namin ang Inyong Pagbiyahe.",
    hero_lead: "MANONG — Ang Inyong Maaasahang Kasama sa Bawat Biyahe",
    hero_support: "Tuklasin ang mga ruta, alamin ang pamasahe, at gamitin ang pamilyar na landmark para bumiyahe nang may kumpiyansa saanman sa Pilipinas.",
    cta_primary: "Magpa-update",
    cta_secondary: "Alamin pa",
    mission_title: "Aming Misyon (Mission)",
    mission_body: "Makabuo ng isang madaling ma-access at gamitin na digital na plataporma na tutulong sa mga Pilipino na mas madaling makapaglakbay gamit ang pampublikong transportasyon nang may kumpiyansa at kapanatagan. Layunin ng Manong na gawing mas simple ang paghahanap ng impormasyon tungkol sa mga ruta, pamasahe, at mga opsyon sa transportasyon upang matulungan ang mga mananakay na makagawa ng mas tama at matalinong desisyon sa kanilang paglalakbay.",
    vision_title: "Aming Bisyon (Vision)",
    vision_body: "Maging isang pinagkakatiwalaang digital na kasama ng bawat Pilipinong mananakay sa pamamagitan ng pagbibigay ng mas madaling ma-access, maunawaan, at magamit na impormasyon tungkol sa pampublikong transportasyon. Hangad ng Manong ang isang kinabukasan kung saan ang bawat mananakay ay may kumpiyansa sa pagpunta sa mga hindi pamilyar na lugar, mas nauunawaan ang kanilang mga opsyon sa transportasyon, at nakararanas ng mas magaan, maayos, at maginhawang paglalakbay saanman sa Pilipinas.",
    how_it_works: "Paano gumagana",
    step1_title: "Mag-pin gamit ang landmark",
    step1_body: "Pumili ng pamilyar na landmark malapit sa destinasyon para mas mabilis makapag-orient.",
    step2_title: "Tingnan ang minimum na pasahe",
    step2_body: "May paunang taya ng minimum na pasahe para mapaghandaan ang budget.",
    step3_title: "I-rate at ibahagi ang ruta",
    step3_body: "Tulungan ang komunidad sa pag-rate ng ruta o pagbigay ng mas mainam na alternatibo.",
    map_controls: "Mga kontrol ng mapa",
    map_zoom_in: "Palakihin ang mapa",
    map_zoom_out: "Paliitin ang mapa",
    map_reset_view: "I-reset ang mapa",
    map_reset: "I-reset",
    map_title: "Halimbawa ng mapa ng ibinahaging ruta",
    map_description: "Ikinokonekta ng asul na ruta ang dalawang lokasyon sa isang komunidad.",
    map_start: "Simula ng ruta",
    map_destination: "Destinasyon ng ruta",
    map_instructions: "I-drag para igalaw, gamitin ang + o − para mag-zoom, o pumili ng marker.",
    map_start_selected: "Napili ang simula ng ruta.",
    map_destination_selected: "Napili ang destinasyon ng ruta.",
    map_zoom_changed: "Nagbago ang zoom ng mapa.",
    map_view_reset: "Na-reset ang mapa.",
    fare_preview: "Tantyang Pasahe (placeholder)",
    route_rating: "Pag-rate ng Ruta (placeholder)",
    map_placeholder: "Placeholder ng Mapa",
    about_title: "Tungkol sa Manong App",
    about_intro: "Gumagawa kami ng commuter helper na may malinaw na landmark-based directions, tapat na pasahe, at komunidad para sa mga ruta.",
    about_who: "Para kanino",
    about_who_body: "Para sa sinumang nagko-commute sa mga lungsod sa Pilipinas — jeepney, bus, tren, tricycle — na mas sanay sa mga landmark.",
    about_fare: "Bakit mahalaga ang pasahe",
    about_fare_body: "Ang kaalaman sa minimum na pasahe ay nakatutulong para makapagplano at maiwasan ang gulat.",
    about_comm: "Patakaran ng komunidad",
    about_comm_body: "Konstrukitbo at magalang na pagbabahagi ng ruta. May moderation laban sa spam at hindi ligtas na nilalaman.",
    roadmap: "Roadmap (pangkalahatan)",
    roadmap_body: "Yugto 1: core app at data • Yugto 2: pinalawak na saklaw ng pasahe • Yugto 3: mga tool ng komunidad.",
    contact_title: "Makipag-ugnayan",
    contact_intro: "May tanong, puna, o partnership? Ipadala ang iyong mensahe sa ibaba.",
    form_name: "Pangalan",
    form_email: "Email",
    form_message: "Mensahe",
    form_send: "Ipadala",
    faq_title: "Mga madalas itanong",
    faq_q1: "Final na ba ang pasahe?",
    faq_a1: "Hindi. Tantya lang ang minimum na pasahe para sa gabay.",
    faq_q2: "Gagana ba kahit walang internet?",
    faq_a2: "Hindi pa. Naka-plano ang offline mode.",
    faq_q3: "Pwede bang magdagdag ng sarili kong ruta?",
    faq_a3: "Oo, bahagi ito ng roadmap ng komunidad.",
    faq_q4: "Magkakaroon ba ng safety features?",
    faq_a4: "Oo. Balak naming i-flag ang delikadong bahagi at i-highlight ang mas ligtas na alternatibo.",
    faq_q5: "Aling mga lungsod ang uunahin?",
    faq_a5: "Uunahin ang malalaking metro sa Pilipinas, kasunod ang mas malawak na coverage.",
    footer_privacy: "Privacy",
    footer_rights: "Nakalaan ang lahat ng karapatan."
  }
};

function setLang(lang) {
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'fil' ? 'fil' : 'en';
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  // update active aria
  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
  });
  // update nav labels
  document.querySelectorAll("nav a[data-i18n]").forEach(a => {
    const key = a.getAttribute("data-i18n");
    if (dict[key]) a.textContent = dict[key];
  });
}

// init
document.addEventListener("DOMContentLoaded", () => {
  // hamburger menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navMenu.classList.toggle("active");
      const menuIcon = menuToggle.querySelector("i");
      if (menuIcon) {
        menuIcon.classList.toggle("ph-list", isOpen);
        menuIcon.classList.toggle("ph-x", !isOpen);
      }
    });
    
    // close menu when link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("active");
        const menuIcon = menuToggle.querySelector("i");
        if (menuIcon) {
          menuIcon.classList.add("ph-list");
          menuIcon.classList.remove("ph-x");
        }
      });
    });
  }
  
  // Theme setup: persisted preference + system preference fallback.
  const themeButtons = document.querySelectorAll(".dark-mode-toggle");
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function renderThemeIcons(theme) {
    themeButtons.forEach((button) => {
      const icon = button.querySelector("i");
      const isDark = theme === "dark";
      if (icon) {
        icon.classList.toggle("ph-moon", !isDark);
        icon.classList.toggle("ph-sun", isDark);
      }
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("aria-pressed", isDark ? "true" : "false");
    });
  }

  function applyTheme(theme, animate = false) {
    const resolvedTheme = theme === "system"
      ? (systemPrefersDark.matches ? "dark" : "light")
      : theme;

    const update = () => {
      document.documentElement.setAttribute("data-theme", resolvedTheme);
      renderThemeIcons(resolvedTheme);
    };

    // Use the browser View Transitions API when available; otherwise update normally.
    if (animate && document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.style.setProperty("--theme-transition-origin", "50% 50%");
      document.startViewTransition(() => update());
    } else {
      update();
    }
  }

  function toggleDarkMode() {
    const current = document.documentElement.getAttribute("data-theme") ||
      (systemPrefersDark.matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next, true);
  }

  themeButtons.forEach((button) => button.addEventListener("click", toggleDarkMode));
  applyTheme(savedTheme || "system");

  systemPrefersDark.addEventListener?.("change", () => {
    if (!localStorage.getItem("theme") || localStorage.getItem("theme") === "system") {
      applyTheme("system");
    }
  });

  // active nav - updated for anchor-based navigation
  function updateActiveNav() {
    const hash = location.hash || '#home';
    document.querySelectorAll("nav a").forEach(a => {
      a.classList.remove("active");
      const href = a.getAttribute("href");
      if (href === hash) {
        a.classList.add("active");
      }
    });
  }
  
  // Update active nav on page load and hash change
  updateActiveNav();
  window.addEventListener('hashchange', updateActiveNav);
  
  // Click handler for nav links to close mobile menu
  document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", () => {
      if (menuToggle && navMenu) {
        menuToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("active");
        const menuIcon = menuToggle.querySelector("i");
        if (menuIcon) {
          menuIcon.classList.add("ph-list");
          menuIcon.classList.remove("ph-x");
        }
      }
    });
  });
  
  // default language EN
  setLang("en");

  document.querySelectorAll("[data-photo-carousel]").forEach(carousel => {
    const slides = [...carousel.querySelectorAll("[data-photo-slide]")];
    const dots = [...carousel.querySelectorAll("[data-photo-dot]")];
    let activeSlide = 0;
    let autoplay;

    function showPhotoSlide(index) {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
      dots.forEach((dot, dotIndex) => {
        dot.setAttribute("aria-current", String(dotIndex === activeSlide));
      });
    }

    function stopAutoplay() {
      window.clearInterval(autoplay);
      autoplay = undefined;
    }

    function startAutoplay() {
      if (!autoplay && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        autoplay = window.setInterval(() => showPhotoSlide(activeSlide + 1), 5000);
      }
    }

    carousel.querySelector("[data-photo-prev]").addEventListener("click", () => {
      showPhotoSlide(activeSlide - 1);
    });
    carousel.querySelector("[data-photo-next]").addEventListener("click", () => {
      showPhotoSlide(activeSlide + 1);
    });
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => showPhotoSlide(index));
    });
    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", event => {
      if (!carousel.contains(event.relatedTarget)) startAutoplay();
    });
    startAutoplay();
  });

  const mapWidget = document.querySelector("[data-route-map]");
  if (mapWidget) {
    const map = mapWidget.querySelector(".route-map");
    const svg = mapWidget.querySelector(".route-map-canvas");
    const status = mapWidget.querySelector(".route-map-status");
    const initialView = { x: 0, y: 0, width: 640, height: 360 };
    const view = { ...initialView };
    let dragStart = null;

    function currentMapText(key) {
      const lang = document.documentElement.lang === "fil" ? "fil" : "en";
      return I18N[lang][key];
    }

    function clampView() {
      view.x = Math.max(0, Math.min(initialView.width - view.width, view.x));
      view.y = Math.max(0, Math.min(initialView.height - view.height, view.y));
    }

    function renderView() {
      svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
    }

    function zoomMap(factor) {
      const width = Math.max(initialView.width / 2, Math.min(initialView.width, view.width * factor));
      const height = width * initialView.height / initialView.width;
      const centerX = view.x + view.width / 2;
      const centerY = view.y + view.height / 2;
      view.width = width;
      view.height = height;
      view.x = centerX - width / 2;
      view.y = centerY - height / 2;
      clampView();
      renderView();
      status.textContent = currentMapText("map_zoom_changed");
    }

    mapWidget.querySelectorAll("[data-map-zoom]").forEach(button => {
      button.addEventListener("click", () => {
        zoomMap(button.dataset.mapZoom === "in" ? 0.8 : 1.25);
      });
    });

    mapWidget.querySelector("[data-map-reset]").addEventListener("click", () => {
      Object.assign(view, initialView);
      renderView();
      status.textContent = currentMapText("map_view_reset");
    });

    mapWidget.querySelectorAll("[data-route-point]").forEach(point => {
      function selectPoint() {
        mapWidget.querySelectorAll("[data-route-point]").forEach(marker => {
          marker.setAttribute("aria-pressed", String(marker === point));
        });
        const key = point.dataset.routePoint === "start"
          ? "map_start_selected"
          : "map_destination_selected";
        status.textContent = currentMapText(key);
      }

      point.addEventListener("click", selectPoint);
      point.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectPoint();
        }
      });
    });

    map.addEventListener("pointerdown", event => {
      if (event.button !== 0 || event.target.closest("[data-route-point], .route-map-controls")) return;
      dragStart = {
        pointerId: event.pointerId,
        clientX: event.clientX,
        clientY: event.clientY,
        x: view.x,
        y: view.y
      };
      map.setPointerCapture(event.pointerId);
      map.classList.add("is-dragging");
    });

    map.addEventListener("pointermove", event => {
      if (!dragStart || event.pointerId !== dragStart.pointerId) return;
      const rect = map.getBoundingClientRect();
      view.x = dragStart.x - (event.clientX - dragStart.clientX) * view.width / rect.width;
      view.y = dragStart.y - (event.clientY - dragStart.clientY) * view.height / rect.height;
      clampView();
      renderView();
    });

    function stopMapDrag(event) {
      if (!dragStart || event.pointerId !== dragStart.pointerId) return;
      dragStart = null;
      map.classList.remove("is-dragging");
      if (map.hasPointerCapture(event.pointerId)) map.releasePointerCapture(event.pointerId);
    }

    map.addEventListener("pointerup", stopMapDrag);
    map.addEventListener("pointercancel", stopMapDrag);
  }

  // form validation (front-end only)
  const form = document.querySelector("form[data-contact]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("[name='name']");
      const email = form.querySelector("[name='email']");
      const message = form.querySelector("[name='message']");
      let ok = true;
      [name,email,message].forEach(f => f.setCustomValidity(""));
      if (!name.value.trim()) { name.setCustomValidity("Required"); ok = false; }
      if (!email.value.includes("@")) { email.setCustomValidity("Invalid email"); ok = false; }
      if (!message.value.trim()) { message.setCustomValidity("Required"); ok = false; }
      if (!ok) { form.reportValidity(); return; }
      // Fake success
      const btn = form.querySelector("button[type='submit']");
      btn.disabled = true; btn.textContent = "Sent (demo)";
      const note = document.createElement("p");
      note.className = "help";
      note.textContent = "This is a demo. Connect a form service to receive messages.";
      form.appendChild(note);
    });
  }
});

// expose for buttons
window.switchToEN = () => setLang("en");
window.switchToFIL = () => setLang("fil");