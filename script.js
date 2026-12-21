
/* =====================================================
   YEFTA ASYEL PORTFOLIO
   Global Navigation & Nested Page Transitions
===================================================== */


/* =====================================================
   01. ELEMENT REFERENCES
===================================================== */

const pageViewport = document.getElementById("pageViewport");
const pageTrack = document.getElementById("pageTrack");

const globalFooter = document.getElementById("siteFooter");
const footerContext = document.getElementById("footerContext");

const aboutTrack = document.getElementById("aboutTrack");
const aboutIntroduction = document.getElementById("aboutIntroduction");
const aboutDetails = document.getElementById("aboutDetails");
const detailsScroll = document.getElementById("detailsScroll");

const pagePanels = [
    ...document.querySelectorAll(".page-panel")
];


/* Main pages occupy three horizontal positions. */

const pageIndices = {
    home: 0,
    about: 1,
    projects: 2
};

const validRoutes = [
    "home",
    "about",
    "about-details",
    "projects"
];

const pageTitles = {
    home: "Yefta Asyel | Portfolio",
    about: "About | Yefta Asyel",
    "about-details": "More of Me | Yefta Asyel",
    projects: "Projects | Yefta Asyel"
};

let currentRoute = "home";
let currentPage = "home";


/* =====================================================
   02. ROUTE MANAGEMENT
===================================================== */

function getRouteFromHash() {

    const hash = window.location.hash.replace("#", "");

    return validRoutes.includes(hash)
        ? hash
        : "home";

}


function getParentPage(route) {

    if (route === "about-details") {
        return "about";
    }

    return route;

}


function getPageIndex(page) {

    return pageIndices[page] ?? 0;

}


/* =====================================================
   03. GLOBAL NAVIGATION STATE
===================================================== */

function updateMainNavigation(page) {

    document.querySelectorAll(".nav-link").forEach((link) => {

        const isActive =
            link.dataset.routeTarget === page;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}


function updateFooter(page) {

    /*
       Home does not have a footer.
       About and Projects share one stationary footer.
    */

    if (globalFooter) {
        globalFooter.hidden = page === "home";
        globalFooter.setAttribute(
            "aria-hidden",
            String(page === "home")
        );
    }

    if (footerContext) {

        const labels = {
            about: "About / Introduction",
            projects: "Selected Projects"
        };

        footerContext.textContent = labels[page] || "";

    }

}


/* =====================================================
   04. HORIZONTAL PAGE TRANSITION
===================================================== */

function updateHorizontalPosition() {

    if (!pageTrack || !pageViewport) {
        return;
    }

    const index = getPageIndex(currentPage);

    const offset = index * pageViewport.clientWidth;

    pageTrack.style.transform =
        `translate3d(-${offset}px, 0, 0)`;

}


function updateHorizontalAccessibility() {

    pagePanels.forEach((panel) => {

        const isActive =
            panel.dataset.page === currentPage;

        panel.inert = !isActive;

        panel.setAttribute(
            "aria-hidden",
            String(!isActive)
        );

    });

}


/* =====================================================
   05. VERTICAL ABOUT TRANSITION
===================================================== */

function updateAboutView(view) {

    if (!aboutTrack || !aboutIntroduction || !aboutDetails) {
        return;
    }

    const showDetails = view === "details";


    /*
       The details view is physically located below
       the introduction view.

       More of Me:
       Move the vertical track upward to reveal Details.

       Back to Introduction:
       Return the track to its original position.
    */

    aboutTrack.style.transform = showDetails
        ? "translate3d(0, -50%, 0)"
        : "translate3d(0, 0, 0)";


    /* Manage keyboard and screen-reader accessibility */

    aboutIntroduction.inert = showDetails;
    aboutDetails.inert = !showDetails;

    aboutIntroduction.setAttribute(
        "aria-hidden",
        String(showDetails)
    );

    aboutDetails.setAttribute(
        "aria-hidden",
        String(!showDetails)
    );


    /* Reset the destination view */

    if (showDetails && detailsScroll) {
        detailsScroll.scrollTop = 0;
    }

    if (!showDetails && aboutIntroduction) {
        aboutIntroduction.scrollTop = 0;
    }

}


/* =====================================================
   06. MOBILE MENU
===================================================== */

function closeAllMenus() {

    document.querySelectorAll(".nav-menu").forEach((menu) => {
        menu.classList.remove("is-open");
    });

    document.querySelectorAll(".mobile-menu-toggle").forEach((button) => {

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

}


/* Hamburger buttons */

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


/* Close menu on outside click */

document.addEventListener("click", (event) => {

    const insideMenu = event.target.closest(".nav-menu");
    const insideToggle = event.target.closest(".mobile-menu-toggle");

    if (!insideMenu && !insideToggle) {
        closeAllMenus();
    }

});


/* Close menu with Escape */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeAllMenus();
    }

});


/* =====================================================
   07. APPLY ROUTE
===================================================== */

function applyRoute(
    route,
    {
        pushHistory = false,
        focusDestination = false
    } = {}
) {

    if (!validRoutes.includes(route)) {
        return;
    }

    const destinationPage = getParentPage(route);

    const routeChanged = route !== currentRoute;
    const pageChanged = destinationPage !== currentPage;


    /* Avoid unnecessary history entries */

    if (!routeChanged && !pageChanged) {
        return;
    }


    /* Update browser history */

    if (pushHistory) {

        history.pushState(
            { route },
            "",
            `#${route}`
        );

    }


    /* Update application state */

    currentRoute = route;
    currentPage = destinationPage;


    /* Update page title */

    document.title = pageTitles[route];


    /* Update the horizontal page position */

    updateHorizontalPosition();


    /* Update the navigation state */

    updateMainNavigation(destinationPage);


    /* Update stationary footer */

    updateFooter(destinationPage);


    /* Update accessibility of horizontal pages */

    updateHorizontalAccessibility();


    /* Update vertical About state */

    updateAboutView(
        route === "about-details" ? "details" : "intro"
    );


    /* Close mobile navigation */

    closeAllMenus();


    /* Move focus to the active content */

    if (focusDestination) {

        let destination;

        if (route === "about-details") {
            destination = aboutDetails;
        } else {
            destination = pagePanels[getPageIndex(destinationPage)];
        }

        destination?.focus({
            preventScroll: true
        });

    }

}


/* =====================================================
   08. INITIALIZE APPLICATION
===================================================== */

function initializeApplication() {

    if (
        !pageViewport ||
        !pageTrack ||
        pagePanels.length !== 3 ||
        !aboutTrack
    ) {

        console.error(
            "Portfolio initialization failed. Check the page structure."
        );

        return;

    }

    const initialRoute = getRouteFromHash();

    currentRoute = initialRoute;
    currentPage = getParentPage(initialRoute);


    /* Normalize the initial URL */

    if (window.location.hash !== `#${initialRoute}`) {

        history.replaceState(
            { route: initialRoute },
            "",
            `#${initialRoute}`
        );

    }


    document.title = pageTitles[initialRoute];

    updateHorizontalPosition();
    updateMainNavigation(currentPage);
    updateFooter(currentPage);
    updateHorizontalAccessibility();

    updateAboutView(
        initialRoute === "about-details" ? "details" : "intro"
    );

}


initializeApplication();


/* =====================================================
   09. HANDLE NAVIGATION ACTIONS
===================================================== */

document.addEventListener("click", (event) => {


    /* Main page navigation */

    const routeTrigger = event.target.closest(
        "[data-route-target]"
    );

    if (routeTrigger) {

        event.preventDefault();

        const destination = routeTrigger.dataset.routeTarget;

        applyRoute(destination, {
            pushHistory: true,
            focusDestination: true
        });

        return;

    }


    /* Nested About navigation */

    const aboutTrigger = event.target.closest(
        "[data-about-view]"
    );

    if (aboutTrigger) {

        event.preventDefault();

        if (currentPage !== "about") {
            return;
        }

        const destination =
            aboutTrigger.dataset.aboutView === "details"
                ? "about-details"
                : "about";

        applyRoute(destination, {
            pushHistory: true,
            focusDestination: true
        });

    }

});


/* =====================================================
   10. BROWSER BACK & FORWARD
===================================================== */

window.addEventListener("popstate", () => {

    const destination = getRouteFromHash();

    applyRoute(destination, {
        pushHistory: false,
        focusDestination: true
    });

});


/* Handle manually changed hash */

window.addEventListener("hashchange", () => {

    const destination = getRouteFromHash();

    if (destination !== currentRoute) {

        applyRoute(destination, {
            pushHistory: false,
            focusDestination: true
        });

    }

});


/* Recalculate horizontal position when window changes */

window.addEventListener("resize", () => {

    updateHorizontalPosition();

    closeAllMenus();

});


/* =====================================================
   11. ABOUT DETAILS ANCHOR NAVIGATION
===================================================== */

const aboutAnchorLinks = document.querySelectorAll(
    "[data-scroll-target]"
);

const aboutSections = [
    ...document.querySelectorAll(
        "#aboutDetails .detail-section[id]"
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


/* Navigate to About subsection */

aboutAnchorLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (
            currentRoute !== "about-details" ||
            !detailsScroll
        ) {
            return;
        }

        const targetId = link.dataset.scrollTarget;
        const target = document.getElementById(targetId);

        if (!target) {
            console.warn(
                `About subsection not found: ${targetId}`
            );

            return;
        }


        const scrollRect = detailsScroll.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        const stickyNav = detailsScroll.querySelector(
            ".details-anchor-nav"
        );

        const stickyOffset = stickyNav
            ? stickyNav.offsetHeight
            : 0;

        const targetPosition =
            detailsScroll.scrollTop +
            targetRect.top -
            scrollRect.top -
            stickyOffset -
            10;


        detailsScroll.scrollTo({

            top: Math.max(0, targetPosition),

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
                ? "auto"
                : "smooth"

        });


        updateActiveAboutAnchor(targetId);

    });

});


/* =====================================================
   12. ABOUT ACTIVE SUBSECTION ON SCROLL
===================================================== */

function updateAboutAnchorOnScroll() {

    if (
        currentRoute !== "about-details" ||
        !detailsScroll
    ) {
        return;
    }

    const scrollRect = detailsScroll.getBoundingClientRect();

    const activationPoint =
        scrollRect.top +
        (
            detailsScroll.querySelector(".details-anchor-nav")?.offsetHeight || 0
        ) +
        30;

    let activeSection = aboutSections[0];


    aboutSections.forEach((section) => {

        const sectionRect = section.getBoundingClientRect();

        if (sectionRect.top <= activationPoint) {
            activeSection = section;
        }

    });


    /* Make Contact active at the end of the page */

    const isAtBottom =
        detailsScroll.scrollTop + detailsScroll.clientHeight >=
        detailsScroll.scrollHeight - 10;

    if (isAtBottom && aboutSections.length > 0) {

        activeSection =
            aboutSections[aboutSections.length - 1];

    }


    if (activeSection) {
        updateActiveAboutAnchor(activeSection.id);
    }

}


detailsScroll?.addEventListener(
    "scroll",
    updateAboutAnchorOnScroll,
    { passive: true }
);


/* =====================================================
   13. THEME MANAGEMENT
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
        // Theme remains available for the current session.
    }

}


function setTheme(theme) {

    const selectedTheme =
        theme === "dark" ? "dark" : "light";

    document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
    );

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


    themeMeta?.setAttribute(
        "content",
        isDark ? "#0B1220" : "#F8FAFC"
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


/* All theme buttons share the same theme */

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


/* Automatically follow system theme when no manual
   preference has been saved. */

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
   14. PROFILE IMAGE FALLBACK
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


    /* Handle cached image */

    if (image.complete && image.naturalWidth > 0) {
        showImage();
    }

}


/* Both Home and About use the same photo */

document.querySelectorAll("[data-profile-image]").forEach((image) => {
    setupProfileImage(image);
});


/* =====================================================
   15. COPYRIGHT YEAR
===================================================== */

document.querySelectorAll("[data-current-year]").forEach((element) => {

    element.textContent = new Date().getFullYear();

});


/* =====================================================
   16. INITIAL ACTIVE ABOUT ANCHOR
===================================================== */

updateActiveAboutAnchor("education");
