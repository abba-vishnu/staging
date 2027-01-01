//-------------- Sticky header and hero header ----------------------------------
document.addEventListener("DOMContentLoaded", () => {
    // --- Shared nav links: ONE list used by both the sticky top menu and the hero header ---
    const WORK_ITEMS = [
        { label: "Showcase", href: `${rootPath}showcase/index.html` },
        { label: "Workbook", href: `${rootPath}workbook/index.html` },
        { label: "Lottie",   href: `${rootPath}lottie/index.html` }
    ];
    const GAME_URL = "https://abba-vishnu.github.io/chrono_thread";
    const NAV_ITEMS = [
        { label: "Capabilities", hash: "capabilities" },
        { label: "Toolkit",      hash: "toolkit" },
        { label: "Journey",      hash: "journey" },
        { label: "Contact",      hash: "contact" }
    ];
    const navLinksHTML = `
        <div class="work-menu">
            <button type="button" class="work-toggle" aria-expanded="false">Work &#9662;</button>
            <div class="work-list">
                ${WORK_ITEMS.map(item => `<a href="${item.href}">${item.label}</a>`).join("")}
                <a class="work-game" href="${GAME_URL}" target="_blank" rel="noopener noreferrer">Play Game &#8599;</a>
            </div>
        </div>
    ` + NAV_ITEMS.map(item => `<a href="${rootPath}index.html#${item.hash}">${item.label}</a>`).join("");

    // --- B. Dynamic Navigation Header Injector ---
    const header = document.getElementById("site-header");
    if (header) {
        header.innerHTML = `
            <div class="nav-left">
                <a href="${rootPath}index.html" id="header-brand-link" class="nav-brand" style="display: flex; align-items: center; gap: 12px; text-decoration: none; color: inherit;">
                    <img class="nav-logo" src="${rootPath}assets/images/logo_white.png" alt="Logo" />
                    <span class="nav-brand-text">
                        <span id="brand-name">${SITE_CONFIG.name.toUpperCase()}</span>
                        <span class="nav-separator"></span>
                        <span class="nav-designation" id="nav-designation">${SITE_CONFIG.title}</span>
                    </span>
                </a>
            </div>
            <button class="mobile-menu-toggle" aria-label="Toggle Navigation" aria-expanded="false">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
            <nav class="nav-links">
                ${navLinksHTML}
            </nav>
        `;

        setupMobileMenu(header.querySelector(".mobile-menu-toggle"), header.querySelector(".nav-links"));

        // Header Scroll Visibility Trigger
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('header-visible');
            } else {
                header.classList.remove('header-visible');
            }
        });
    }

    // --- C. Dynamic Banner Hero Injector ---
    const heroBar = document.getElementById("hero-top-bar");
    if (heroBar) {
        // Automatically grabs from HTML data-badge attribute, or falls back to global config
        const badgeText = heroBar.dataset.badge || SITE_CONFIG.title;
        const taglineText = heroBar.dataset.tagline || "Over a decade of motion design and visual storytelling...";

        heroBar.innerHTML = `
            <a href="${rootPath}index.html" class="hero-left hero-home-link" style="display: flex; align-items: center; gap: 16px; text-decoration: none; color: inherit;">
				<img src="${rootPath}assets/images/logo_white.png" alt="${SITE_CONFIG.name} Logo" style="height: 48px; width: auto; display: block;">
				<h1 class="hero-name" id="hero-name">${SITE_CONFIG.name}</h1>
			</a>
            <div class="hero-separator"></div>
            <div class="hero-right">
                <span class="hero-badge" id="hero-badge">${badgeText}</span>
                <p class="hero-tagline" id="hero-tagline">${taglineText}</p>
            </div>
            <button class="mobile-menu-toggle hero-menu-toggle" aria-label="Toggle Navigation" aria-expanded="false">
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
            <nav class="hero-nav" aria-label="Page sections">
                ${navLinksHTML}
            </nav>
        `;

        setupMobileMenu(heroBar.querySelector(".hero-menu-toggle"), heroBar.querySelector(".hero-nav"));
    }
});

//-------------- Mobile menu: open, fit the screen, close ----------------------
function fitMenu(nav) {
    nav.style.maxHeight = "";
    if (nav.classList.contains("mobile-active")) {
        nav.style.maxHeight = `${window.innerHeight - nav.getBoundingClientRect().top}px`;
    }
}
function setupMobileMenu(toggle, nav) {
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", nav.classList.toggle("mobile-active"));
        fitMenu(nav);
    });
    // Close when a link is chosen
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMobileMenus));
}
function closeMobileMenus() {
    document.querySelectorAll(".mobile-active").forEach(nav => nav.classList.remove("mobile-active"));
    document.querySelectorAll(".mobile-menu-toggle").forEach(btn => btn.setAttribute("aria-expanded", "false"));
}
document.addEventListener("click", e => {
    if (!e.target.closest(".mobile-menu-toggle, .hero-nav, .nav-links")) closeMobileMenus();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMobileMenus(); });
window.addEventListener("resize", () => document.querySelectorAll(".hero-nav, .nav-links").forEach(fitMenu));

//-------------- 10. "Work" dropdown (click to open; click outside or Esc to close) ----------
function closeWorkMenus(except) {
    document.querySelectorAll(".work-menu.open").forEach(menu => {
        if (menu === except) return;
        menu.classList.remove("open");
        menu.querySelector(".work-toggle").setAttribute("aria-expanded", "false");
    });
}
document.addEventListener("click", e => {
    const toggle = e.target.closest(".work-toggle");
    const menu = toggle && toggle.parentElement;
    closeWorkMenus(menu);
    if (menu) toggle.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeWorkMenus(); });

//-------------- 9. Logo / name link: go home, or scroll to top if already home ----------
document.addEventListener("DOMContentLoaded", () => {
    const stripIndex = path => path.replace(/index\.html$/, "");

    document.querySelectorAll("#header-brand-link, .hero-home-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const target = new URL(link.href, document.baseURI);
            if (stripIndex(target.pathname) === stripIndex(location.pathname)) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                history.replaceState(null, "", location.pathname + location.search); // drop any #section from the address
            }
        });
    });
});
