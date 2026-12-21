
/* =====================================================
   YEFTA ASYEL PORTFOLIO
   Horizontal Navigation & Interactions
===================================================== */


/* =====================================================
   01. PAGE CONFIGURATION
===================================================== */

const pageTrack = document.getElementById("pageTrack");

const pagePanels = [
    ...document.querySelectorAll(".page-panel")
];

const pageMap = {
    home: 0,
    about: 1,
    "about-details": 2,
    projects: 3
};

const pageTitles = {
    home: "Yefta Asyel | Portfolio",
    about: "About | Yefta Asyel",
    "about-details": "About Details | Yefta Asyel",
    projects: "Projects | Yefta Asyel"
};

let currentPage = "home";

const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


function getPageFromHash() {
    const hash = window.location.hash.replace("#", "");

    return Object.prototype.hasOwnProperty.call(pageMap, hash)
        ? hash
        : "home";
}


/* =====================================================
   02. PAGE TRANSITION
===================================================== */

function closeAllMenus() {
    document.querySelectorAll(".nav-menu").forEach((menu) => {
        menu.classList.remove("is-open");
    });

    document.querySelectorAll(".mobile-menu-toggle").forEach((button) => {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation menu");
    });
}


function updateNavigation(page) {
    const activeNavigationPage =
        page === "about-details" ? "about" : page;

    document.querySelectorAll(".nav-link").forEach((link) => {
        const isActive =
            link.dataset.pageTarget === activeNavigationPage;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}


function updatePageAccessibility(activePanel) {
    pagePanels.forEach((panel) => {
        const isActive = panel === activePanel;

        panel.inert = !isActive;

        panel.setAttribute(
            "aria-hidden",
            String(!isActive)
        );
    });
}


function navigateTo(
    page,
    {
        pushHistory = true,
        focusPage = true
    } = {}
) {

    if (!Object.prototype.hasOwnProperty.call(pageMap, page)) {
        return;
    }

    const targetPanel = pagePanels[pageMap[page]];

    if (!targetPanel || !pageTrack) {
        return;
    }


    /* Ignore a request to the current page */

    if (page === currentPage) {
        closeAllMenus();

        if (page !== "about-details") {
            targetPanel.scrollTop = 0;
        }

        return;
    }


    /* Update browser history */

    if (pushHistory) {
        history.pushState(
            { page },
            "",
            `#${page}`
        );
    }


    /* Reset target page scroll */

    targetPanel.scrollTop = 0;


    /* Update current state */

    currentPage = page;

    document.title = pageTitles[page];

    pageTrack.style.setProperty(
        "--page-index",
        String(pageMap[page])
    );


    /* Update active navigation */

    updateNavigation(page);


    /* Close mobile navigation */

    closeAllMenus();


    /* Accessibility */

    updatePageAccessibility(targetPanel);


    /* Focus the destination panel */

    if (focusPage) {
        targetPanel.focus({
            preventScroll: true
        });
    }

}


/* Initial route */

function initializePageNavigation() {

    if (!pageTrack || pagePanels.length !== 4) {
        console.error(
            "Portfolio navigation initialization failed: expected four page panels."
        );

        return;
    }

    const initialPage = getPageFromHash();

    currentPage = initialPage;

    pageTrack.style.setProperty(
        "--page-index",
        String(pageMap[initialPage])
    );

    document.title = pageTitles[initialPage];

    const initialPanel = pagePanels[pageMap[initialPage]];

    updateNavigation(initialPage);
    updatePageAccessibility(initialPanel);

    initialPanel.scrollTop = 0;

    /* Normalize the initial URL */

    if (window.location.hash !== `#${initialPage}`) {
        history.replaceState(
            { page: initialPage },
            "",
            `#${initialPage}`
        );
    }

}


initializePageNavigation();


/* =====================================================
   03. PAGE NAVIGATION CLICK HANDLING
===================================================== */

document.addEventListener("click", (event) => {

    const navigationTrigger = event.target.closest(
        "[data-page-target]"
    );

    if (!navigationTrigger) {
        return;
    }

    event.preventDefault();

    const destination = navigationTrigger.dataset.pageTarget;

    navigateTo(destination);

});


/* =====================================================
   04. BROWSER BACK / FORWARD
===================================================== */

window.addEventListener("popstate", () => {

    const destination = getPageFromHash();

    navigateTo(destination, {
        pushHistory: false,
        focusPage: true
    });

});


/* =====================================================
   05. MOBILE NAVIGATION
===================================================== */

document.querySelectorAll(".mobile-menu-toggle").forEach((button) => {

    button.addEventListener("click", () => {

        const menuId = button.getAttribute("aria-controls");

        const menu = document.getElementById(menuId);

        if (!menu) {
            return;
        }

        const isOpen = menu.classList.toggle("is-open");

        button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        button.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

});


/* Close menu when clicking outside */

document.addEventListener("click", (event) => {

    const clickedMenu = event.target.closest(".nav-menu");

    const clickedToggle = event.target.closest(
        ".mobile-menu-toggle"
    );

    if (!clickedMenu && !clickedToggle) {
        closeAllMenus();
    }

});


/* Escape closes mobile menu */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeAllMenus();
    }

});


/* Reset mobile menu on desktop */

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {
        closeAllMenus();
    }

});


/* =====================================================
   06. THEME MANAGEMENT
===================================================== */

const themeButtons = document.querySelectorAll(
    "[data-theme-toggle]"
);

const themeMeta = document.querySelector(
    'meta[name="theme-color"]'
);

const systemThemePreference = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


function getSavedTheme() {

    try {
        return localStorage.getItem("portfolio-theme");
    } catch (error) {
        return null;
    }

}


function saveTheme(theme) {

    try {
        localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
        // Theme remains functional during the current session.
    }

}


function setTheme(theme) {

    const selectedTheme =
        theme === "dark" ? "dark" : "light";

    rootThemeUpdate(selectedTheme);

    const isDark = selectedTheme === "dark";

    themeButtons.forEach((button) => {

        button.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

        button.setAttribute(
            "aria-pressed",
            String(isDark)
        );

    });

    if (themeMeta) {
        themeMeta.setAttribute(
            "content",
            isDark ? "#0B1220" : "#F8FAFC"
        );
    }

}


function rootThemeUpdate(theme) {
    document.documentElement.setAttribute(
        "data-theme",
        theme
    );
}


/* Initial theme */

const savedTheme = getSavedTheme();

const initialTheme =
    savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : systemThemePreference.matches
            ? "dark"
            : "light";

setTheme(initialTheme);


/* Every theme button controls the same global theme */

themeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const nextTheme =
            currentTheme === "dark" ? "light" : "dark";

        setTheme(nextTheme);
        saveTheme(nextTheme);

    });

});


/* Follow system theme if there is no manual preference */

systemThemePreference.addEventListener("change", (event) => {

    const storedTheme = getSavedTheme();

    if (
        storedTheme !== "light" &&
        storedTheme !== "dark"
    ) {
        setTheme(event.matches ? "dark" : "light");
    }

});


/* =====================================================
   07. ABOUT DETAILS ANCHOR NAVIGATION
===================================================== */

const detailsPanel = document.getElementById(
    "page-about-details"
);

const aboutAnchorLinks = document.querySelectorAll(
    "[data-scroll-target]"
);

const aboutSections = [
    ...document.querySelectorAll(
        "#page-about-details .detail-section[id]"
    )
];


function updateActiveAboutAnchor(sectionId) {

    aboutAnchorLinks.forEach((link) => {

        const isActive =
            link.dataset.scrollTarget === sectionId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}


/* Scroll to About subsection */

aboutAnchorLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        if (!detailsPanel || currentPage !== "about-details") {
            return;
        }

        const sectionId = link.dataset.scrollTarget;

        const target = document.getElementById(sectionId);

        if (!target) {
            console.warn(`About section not found: ${sectionId}`);
            return;
        }

        const panelRect = detailsPanel.getBoundingClientRect();

        const targetRect = target.getBoundingClientRect();

        const stickyOffset =
            window.innerWidth > 700 ? 170 : 155;

        const targetPosition =
            detailsPanel.scrollTop +
            targetRect.top -
            panelRect.top -
            stickyOffset;

        detailsPanel.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: reducedMotionQuery.matches ? "auto" : "smooth"
        });

        updateActiveAboutAnchor(sectionId);

    });

});


/* Update active subsection as the user scrolls */

function updateAboutAnchorOnScroll() {

    if (!detailsPanel || currentPage !== "about-details") {
        return;
    }

    const panelTop = detailsPanel.getBoundingClientRect().top;

    const activationPoint =
        panelTop + (
            window.innerWidth > 700 ? 190 : 175
        );

    let activeSection = aboutSections[0];

    aboutSections.forEach((section) => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= activationPoint) {
            activeSection = section;
        }

    });


    /* Select the last section when reaching the bottom */

    const isAtBottom =
        detailsPanel.scrollTop + detailsPanel.clientHeight >=
        detailsPanel.scrollHeight - 10;

    if (isAtBottom && aboutSections.length > 0) {
        activeSection = aboutSections[aboutSections.length - 1];
    }

    if (activeSection) {
        updateActiveAboutAnchor(activeSection.id);
    }

}


detailsPanel?.addEventListener(
    "scroll",
    updateAboutAnchorOnScroll,
    { passive: true }
);


/* =====================================================
   08. PROFILE IMAGE FALLBACK
===================================================== */

function setupProfileImage(image) {

    if (!image) {
        return;
    }

    const container = image.parentElement;

    if (!container) {
        return;
    }


    function showImage() {

        if (image.naturalWidth > 0) {
            container.classList.add("has-image");
        }

    }


    function hideImage() {
        container.classList.remove("has-image");
    }


    image.addEventListener("load", showImage);

    image.addEventListener("error", hideImage);


    /* Cached image support */

    if (image.complete && image.naturalWidth > 0) {
        showImage();
    }

}


/* Apply to every profile photo */

document.querySelectorAll("[data-profile-image]").forEach((image) => {
    setupProfileImage(image);
});


/* =====================================================
   09. COPYRIGHT YEAR
===================================================== */

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
});


/* =====================================================
   10. INITIAL ACCESSIBILITY STATE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    updateNavigation(currentPage);

    const activePanel = pagePanels[pageMap[currentPage]];

    if (activePanel) {
        updatePageAccessibility(activePanel);
    }

});
