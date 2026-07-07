(() => {
  "use strict";

  const THEME_STORAGE_KEY = "ecliptix-theme";
  const LOGO_SRC = "/assets/ecliptix-solutions-logo.png";
  const LOGO_ALT = "Ecliptix Solutions";
  const LOGO_ASSET_AVAILABLE = true;
  const SOCIAL_LINKS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ecliptix-solutions/" },
    { label: "YouTube", href: "https://youtube.com/@ecliptixsolutions?si=lINTsQqtaJivFnzq" },
    { label: "X", href: "https://x.com/AllinOne1443044" },
    { label: "Facebook", href: "https://www.facebook.com/share/1G7J1mMhCN/?mibextid=wwXIfr" },
    { label: "Instagram", href: "https://www.instagram.com/ecliptixsolutions?igsh=MWZ5ZmdyYW9teGs3Zw%3D%3D&utm_source=qr" },
  ];

  const sunIcon = `
    <svg class="ecliptix-theme-toggle__sun lucide lucide-sun" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>`;

  const moonIcon = `
    <svg class="ecliptix-theme-toggle__moon lucide lucide-moon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
    </svg>`;

  const xIcon = `
    <svg class="lucide lucide-x-twitter" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>`;

  function getSystemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  function setTheme(theme, persist = true) {
    const nextTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;

    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        /* localStorage may be unavailable in privacy modes. */
      }
    }

    updateThemeToggles();
  }

  function updateThemeToggles() {
    const currentTheme = document.documentElement.dataset.theme || getStoredTheme() || getSystemTheme();
    const label = currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    document.querySelectorAll(".ecliptix-theme-toggle").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(currentTheme === "dark"));
    });
  }

  function createThemeToggle() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ecliptix-theme-toggle";
    button.innerHTML = `${sunIcon}${moonIcon}`;
    button.addEventListener("click", () => {
      const currentTheme = document.documentElement.dataset.theme || getSystemTheme();
      setTheme(currentTheme === "dark" ? "light" : "dark");
    });
    return button;
  }

  function createLogoImage(context) {
    const image = document.createElement("img");
    image.src = LOGO_SRC;
    image.alt = LOGO_ALT;
    image.decoding = "async";
    image.loading = context === "footer" ? "lazy" : "eager";
    image.width = context === "footer" ? 920 : 880;
    image.height = context === "footer" ? 207 : 198;
    image.onerror = () => {
      const holder = image.closest(".ecliptix-logo-link, .ecliptix-footer-logo");
      if (holder) {
        holder.classList.add("ecliptix-logo-missing");
        holder.textContent = "ECLIPTIX SOLUTIONS";
      }
    };
    return image;
  }

  async function canUseLogoAsset() {
    return LOGO_ASSET_AVAILABLE;
  }

  function applyLogoFallback(element) {
    element.classList.add("ecliptix-logo-missing");
    element.textContent = "ECLIPTIX SOLUTIONS";
  }

  async function upgradeHeader() {
    const header = document.querySelector("header");
    const nav = header?.querySelector("nav");
    if (!header || !nav) return;

    const homeLink = Array.from(nav.querySelectorAll('a[href="/"]')).find((link) =>
      /ECLIPTIX SOLUTIONS/i.test(link.textContent || "") || link.classList.contains("ecliptix-logo-link")
    );

    if (homeLink && !homeLink.classList.contains("ecliptix-logo-link")) {
      homeLink.className = `${homeLink.className} ecliptix-logo-link`.trim();
      homeLink.setAttribute("aria-label", "Ecliptix Solutions homepage");
      homeLink.textContent = "";
      if (await canUseLogoAsset()) {
        homeLink.appendChild(createLogoImage("header"));
      } else {
        applyLogoFallback(homeLink);
      }
      homeLink.addEventListener("click", (event) => {
        const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
        if (currentPath === "/") {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.pushState(null, "", "/");
        }
      });
    }

    const actionCluster = nav.lastElementChild;
    if (actionCluster && !actionCluster.querySelector(".ecliptix-theme-toggle")) {
      const toggle = createThemeToggle();
      actionCluster.insertBefore(toggle, actionCluster.firstElementChild);
    }

    updateThemeToggles();
  }

  async function upgradeFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const brandText = Array.from(footer.querySelectorAll("div")).find((node) =>
      node.children.length === 0 && /ECLIPTIX SOLUTIONS/i.test(node.textContent || "")
    );

    if (brandText && !brandText.classList.contains("ecliptix-footer-logo")) {
      brandText.className = "ecliptix-footer-logo";
      brandText.setAttribute("aria-label", LOGO_ALT);
      brandText.textContent = "";
      if (await canUseLogoAsset()) {
        brandText.appendChild(createLogoImage("footer"));
      } else {
        applyLogoFallback(brandText);
      }
    }

    updateFooterSocialLinks(footer);
  }

  function updateFooterSocialLinks(footer) {
    const existingAnchors = Array.from(footer.querySelectorAll("a[aria-label]"));
    const socialAnchors = existingAnchors.filter((anchor) =>
      ["Instagram", "Facebook", "LinkedIn", "YouTube", "X", "X (Twitter)"].includes(anchor.getAttribute("aria-label"))
    );
    let socialRow = socialAnchors[0]?.parentElement;

    if (!socialRow) {
      const brandColumn = footer.querySelector(".ecliptix-footer-logo")?.closest("div");
      if (!brandColumn) return;
      socialRow = document.createElement("div");
      socialRow.className = "mt-6 flex items-center gap-3 text-white/65";
      brandColumn.appendChild(socialRow);
    }

    SOCIAL_LINKS.forEach(({ label, href }) => {
      let anchor = Array.from(socialRow.querySelectorAll("a")).find((item) => {
        const aria = item.getAttribute("aria-label");
        return aria === label || (label === "X" && aria === "X (Twitter)");
      });

      if (!anchor && label === "X") {
        anchor = document.createElement("a");
        anchor.className = "p-2 rounded-full hover:bg-white/[0.05] hover:text-cyan-accent";
        anchor.innerHTML = xIcon;
        socialRow.appendChild(anchor);
      }

      if (!anchor) return;
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", label);
      anchor.setAttribute("title", label);
    });
  }

  function removeLovableBadge() {
    document.querySelectorAll("#lovable-badge").forEach((badge) => badge.remove());
  }

  function enhanceSiteChrome() {
    removeLovableBadge();
    upgradeHeader();
    upgradeFooter();
  }

  const initialTheme = getStoredTheme() || document.documentElement.dataset.theme || getSystemTheme();
  setTheme(initialTheme, Boolean(getStoredTheme()));

  if (window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", () => {
      if (!getStoredTheme()) setTheme(getSystemTheme(), false);
    });
  }

  function scheduleChromeEnhancements() {
    enhanceSiteChrome();
    window.setTimeout(enhanceSiteChrome, 250);
    window.setTimeout(enhanceSiteChrome, 1000);
  }

  window.addEventListener("load", () => {
    window.setTimeout(scheduleChromeEnhancements, 700);
  }, { once: true });

  window.setTimeout(() => {
    if (document.readyState === "complete") scheduleChromeEnhancements();
  }, 1800);

  const observer = new MutationObserver(() => {
    window.requestAnimationFrame(enhanceSiteChrome);
  });

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      if (!document.body) return;
      observer.observe(document.body, { childList: true, subtree: true });
    }, 2200);
  }, { once: true });

  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  if (normalizedPath !== "/" && normalizedPath !== "/about") return;

  const content = {
    "/": {
      eyebrow: "Built with purpose",
      title: "The direction behind every build.",
      lead: "Clear principles keep our work useful long after launch. They shape what we recommend, how we execute, and the outcomes we measure.",
    },
    "/about": {
      eyebrow: "What guides us",
      title: "Ambition grounded in practical outcomes.",
      lead: "Ecliptix brings strategy, technology, automation, and creative execution together around one idea: digital work should make a measurable difference.",
    },
  }[normalizedPath];

  const sectionMarkup = `
    <section id="our-purpose" class="ecliptix-purpose" aria-labelledby="our-purpose-title">
      <div class="ecliptix-purpose__inner">
        <div class="ecliptix-purpose__intro">
          <div>
            <p class="ecliptix-purpose__eyebrow">${content.eyebrow}</p>
            <h2 id="our-purpose-title">${content.title}</h2>
          </div>
          <p class="ecliptix-purpose__lead">${content.lead}</p>
        </div>

        <div class="ecliptix-purpose__grid">
          <article class="ecliptix-purpose__card">
            <span class="ecliptix-purpose__number" aria-hidden="true">01</span>
            <h3>Our Vision</h3>
            <p>To become a trusted digital growth partner for businesses worldwide by combining strategy, technology, automation, and creative execution.</p>
          </article>

          <article class="ecliptix-purpose__card">
            <span class="ecliptix-purpose__number" aria-hidden="true">02</span>
            <h3>Our Mission</h3>
            <p>To help businesses build reliable websites, software, CRM systems, AI automation, eCommerce operations, and digital marketing systems that create measurable growth.</p>
          </article>

          <article class="ecliptix-purpose__card">
            <span class="ecliptix-purpose__number" aria-hidden="true">03</span>
            <h3>Our Goal</h3>
            <p>To deliver practical, scalable, and result-focused digital solutions that improve visibility, operations, customer experience, and revenue.</p>
          </article>
        </div>

        <div class="ecliptix-purpose__career">
          <div class="ecliptix-purpose__career-copy">
            <span class="ecliptix-purpose__career-mark" aria-hidden="true">+</span>
            <div>
              <h3>Careers / Join Our Team</h3>
              <p>We are always open to talented developers, designers, marketers, automation experts, and eCommerce specialists who want to build meaningful digital solutions with Ecliptix Solutions.</p>
            </div>
          </div>
          <div class="ecliptix-purpose__actions">
            <a class="ecliptix-purpose__button ecliptix-purpose__button--primary" href="/contact">Join our team</a>
            <a class="ecliptix-purpose__button ecliptix-purpose__button--secondary" href="https://wa.me/919879679565?text=Hi%20Ecliptix%20Solutions%2C%20I%27m%20interested%20in%20joining%20your%20team." target="_blank" rel="noopener noreferrer" aria-label="Talk to Ecliptix Solutions about careers on WhatsApp">WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>`;

  function ensurePurposeSection() {
    if (document.getElementById("our-purpose")) return;

    const main = document.querySelector("main");
    if (!main) return;

    const template = document.createElement("template");
    template.innerHTML = sectionMarkup.trim();
    const section = template.content.firstElementChild;

    if (normalizedPath === "/" && main.lastElementChild) {
      main.insertBefore(section, main.lastElementChild);
    } else {
      main.appendChild(section);
    }
  }

  window.addEventListener("load", () => {
    window.setTimeout(ensurePurposeSection, 900);
    window.setTimeout(ensurePurposeSection, 1800);
    window.setTimeout(ensurePurposeSection, 2800);
  }, { once: true });
})();
