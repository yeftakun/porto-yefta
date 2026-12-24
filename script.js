
/* =====================================================
   YEFTA ASYEL PORTFOLIO
   Global Navigation, Contact & Project Modal
===================================================== */


/* =====================================================
   01. CONFIGURATION
===================================================== */

/*
  Update these two values when your contact details
  are ready. Leave them empty until then.
*/

const CONTACT = {
    email: "yeftakun34@gmail.com",
    whatsapp: "+62895329517355",

    github: "https://github.com/yeftakun",
    website: "https://yeftaasyel.net"
};


/* =====================================================
   02. PROJECT DATABASE
===================================================== */

/*
  Each project uses the same reusable case study template.

  Gallery images can be added later under:
  assets/images/projects/<project-folder>/
*/

const PROJECTS = {

    /* ---------------------------------------------
       PRINTORDER
    --------------------------------------------- */

    printorder: {

        id: "printorder",

        title: "PrintOrder",

        subtitle:
            "Privacy-oriented self-service printing platform.",

        category: "WEB PLATFORM",

        tags: [
            "Web Application",
            "Full Stack",
            "Featured Project"
        ],

        overview: [
            "PrintOrder is a web-based self-service printing platform designed to simplify how customers submit documents and configure print jobs at a printing shop.",
            "The platform focuses on a more privacy-oriented workflow by allowing customers to use their own devices when preparing document submissions."
        ],

        problem: [
            "In conventional printing workflows, customers often send private documents through messaging applications. Shop operators may need to download and open those documents on their own devices before printing.",
            "This can leave document copies in download folders, application history, or other storage locations after the printing process."
        ],

        solution: [
            "PrintOrder provides a browser-based customer workflow. Customers can connect to a shop session, upload documents, and configure printing requirements through their own devices.",
            "A separate Windows client at the printing shop receives print tasks from the server and handles the shop-side printing workflow.",
            "The system is designed around temporary document handling rather than permanent storage."
        ],

        features: [

            {
                title: "Shop Session Connection",
                description:
                    "Customers can connect to a printing shop using its shop code and session workflow."
            },

            {
                title: "Browser-Based Document Upload",
                description:
                    "Customers submit documents from their own devices without relying on personal messaging accounts."
            },

            {
                title: "Print Configuration",
                description:
                    "Customers can specify printing requirements such as paper size, copies, and other supported settings."
            },

            {
                title: "Shop-Side Print Client",
                description:
                    "A separate Windows application receives and manages incoming print tasks."
            },

            {
                title: "Temporary Document Handling",
                description:
                    "The workflow is designed to limit document retention to the required printing process."
            }

        ],

        contributions: [

            "Designed and developed the self-service printing workflow.",

            "Worked on the customer-facing web application and server-side functionality.",

            "Developed the separate Windows printing client.",

            "Worked on real-time communication and print-job coordination.",

            "Designed document handling around temporary storage."
        ],

        technologies: [

            {
                name: "JavaScript",
                icon: "https://cdn.simpleicons.org/javascript/F7DF1E"
            },

            {
                name: "Node.js",
                icon: "https://cdn.simpleicons.org/nodedotjs/339933"
            },

            {
                name: ".NET",
                icon: "https://cdn.simpleicons.org/dotnet/512BD4"
            },

            {
                name: "PostgreSQL",
                icon: "https://cdn.simpleicons.org/postgresql/4169E1"
            },

            {
                name: "WebSocket",
                icon: "https://cdn.simpleicons.org/socketdotio/010101"
            },

            {
                name: "Git",
                icon: "https://cdn.simpleicons.org/git/F05032"
            }

        ],

        gallery: [

            {
                src: "assets/images/projects/printorder/01-main-interface.jpg",
                caption: "Main application interface"
            },

            {
                src: "assets/images/projects/printorder/02-customer-session.jpg",
                caption: "Customer session interface"
            },

            {
                src: "assets/images/projects/printorder/03-print-configuration.jpg",
                caption: "Print configuration"
            },

            {
                src: "assets/images/projects/printorder/04-shop-client.jpg",
                caption: "Shop-side printing client"
            }

        ],

        links: {
            github: "https://github.com/yeftakun/PrintForm",
            demo: "https://printorder.web.id"
        }

    },


    /* ---------------------------------------------
       BOOK ROOM
    --------------------------------------------- */

    bookroom: {

        id: "bookroom",

        title: "Book Room",

        subtitle: "Room booking and management application.",

        category: "APPLICATION",

        tags: [
            "Application Development",
            "Selected Project"
        ],

        overview: [
            "Book Room is a room booking and management application.",
            "A more detailed project overview will be added when the final project documentation and screenshots are ready."
        ],

        problem: [
            "The project background and specific problem statement have not been documented in this portfolio yet."
        ],

        solution: [
            "The implementation approach and application workflow will be documented in a later update."
        ],

        features: [],

        contributions: [],

        technologies: [],

        gallery: [

            {
                src: "assets/images/projects/book-room/01-main-interface.jpg",
                caption: "Main application interface"
            },

            {
                src: "assets/images/projects/book-room/02-booking-interface.jpg",
                caption: "Booking interface"
            },

            {
                src: "assets/images/projects/book-room/03-management-interface.jpg",
                caption: "Management interface"
            }

        ],

        links: {
            github: "https://github.com/yeftakun/book-room",
            demo: ""
        }

    },


    /* ---------------------------------------------
       HALL CONFIG
    --------------------------------------------- */

    hallconfig: {

        id: "hallconfig",

        title: "Hall Config",

        subtitle: "Controller configuration project.",

        category: "DESKTOP SOFTWARE",

        tags: [
            "Desktop Software",
            "Selected Project"
        ],

        overview: [
            "Hall Config is a controller configuration software project.",
            "The detailed project context, supported functionality, and implementation information will be added in a later update."
        ],

        problem: [
            "The specific problem statement and use cases have not been documented in this portfolio yet."
        ],

        solution: [
            "The implementation details and configuration workflow will be documented in a later update."
        ],

        features: [],

        contributions: [],

        technologies: [],

        gallery: [

            {
                src: "assets/images/projects/hall-config/01-main-interface.jpg",
                caption: "Main application interface"
            },

            {
                src: "assets/images/projects/hall-config/02-configuration-interface.jpg",
                caption: "Controller configuration interface"
            },

            {
                src: "assets/images/projects/hall-config/03-settings-interface.jpg",
                caption: "Application settings"
            }

        ],

        links: {
            github: "https://github.com/yeftakun/hall-config",
            demo: ""
        }

    }

};


/* =====================================================
   03. DOM REFERENCES
===================================================== */

const pageViewport = document.getElementById("pageViewport");
const pageTrack = document.getElementById("pageTrack");

const pageFooters = document.querySelectorAll(".page-footer");
const backToTopButton = document.getElementById("backToTop");

const aboutTrack = document.getElementById("aboutTrack");
const aboutIntroduction = document.getElementById("aboutIntroduction");
const aboutDetails = document.getElementById("aboutDetails");
const detailsScroll = document.getElementById("detailsScroll");

const projectModal = document.getElementById("projectModal");
const projectModalDialog = document.getElementById("projectModalDialog");
const projectModalScroll = document.getElementById("projectModalScroll");
const projectModalContent = document.getElementById("projectModalContent");
const modalCloseButton = document.getElementById("modalCloseButton");

const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("projectModalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalTags = document.getElementById("modalTags");

const contactLinks = document.getElementById("contactLinks");


/* =====================================================
   04. APPLICATION STATE
===================================================== */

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

let activeProject = null;
let activeGalleryIndex = 0;

let lastFocusedElement = null;
let modalCloseTimer = null;
let modalIsOpen = false;

const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =====================================================
   05. UTILITY FUNCTIONS
===================================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        (character) => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];

        }
    );

}


function externalLinkAttributes() {
    return 'target="_blank" rel="noopener noreferrer"';
}


function getRouteFromHash() {

    const hash = window.location.hash.replace("#", "");

    return validRoutes.includes(hash)
        ? hash
        : "home";

}


function getParentPage(route) {

    return route === "about-details"
        ? "about"
        : route;

}


function getPageIndex(page) {

    return pageIndices[page] ?? 0;

}


/* =====================================================
   06. GLOBAL NAVIGATION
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


function updateFooter(route) {

    pageFooters.forEach((footer) => {

        const isActive = footer.dataset.footerRoute === route;

        footer.classList.toggle("is-active", isActive);
        footer.setAttribute("aria-hidden", String(!isActive));
        footer.inert = !isActive;

    });

}


/* =====================================================
   BACK TO TOP / ACTIVE SCROLL CONTAINER
===================================================== */

function getActiveScrollContainer() {

    if (currentRoute === "about-details") {
        return detailsScroll;
    }

    if (currentRoute === "about") {
        return aboutIntroduction;
    }

    return document.getElementById(`page-${currentPage}`);

}


function updateBackToTop() {

    if (!backToTopButton) {
        return;
    }

    const activeScroller = getActiveScrollContainer();
    const shouldShow = Boolean(activeScroller && activeScroller.scrollTop > 320);

    backToTopButton.classList.toggle("is-visible", shouldShow);
    backToTopButton.setAttribute("aria-hidden", String(!shouldShow));
    backToTopButton.disabled = !shouldShow;

}


[
    document.getElementById("page-home"),
    aboutIntroduction,
    detailsScroll,
    document.getElementById("page-projects")
].filter(Boolean).forEach((scrollContainer) => {

    scrollContainer.addEventListener("scroll", updateBackToTop, { passive: true });

});


backToTopButton?.addEventListener("click", () => {

    const activeScroller = getActiveScrollContainer();

    activeScroller?.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });

});


function updateHorizontalPosition() {

    if (!pageTrack) {
        return;
    }

    const index = getPageIndex(currentPage);

    const offset = index * (100 / 3);

    pageTrack.style.transform =
        `translate3d(-${offset}%, 0, 0)`;

}


function updateHorizontalAccessibility() {

    document.querySelectorAll(".page-panel").forEach((panel) => {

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
   07. VERTICAL ABOUT NAVIGATION
===================================================== */

function updateAboutView(view) {

    if (!aboutTrack || !aboutIntroduction || !aboutDetails) {
        return;
    }

    const showDetails = view === "details";

    aboutTrack.style.transform = showDetails
        ? "translate3d(0, -50%, 0)"
        : "translate3d(0, 0, 0)";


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


    if (showDetails && detailsScroll) {
        detailsScroll.scrollTop = 0;
    }

    if (!showDetails && aboutIntroduction) {
        aboutIntroduction.scrollTop = 0;
    }


    if (showDetails) {
        updateActiveAboutAnchor("education");
    }

}


/* =====================================================
   08. MOBILE NAVIGATION
===================================================== */

function closeAllMenus() {

    document.querySelectorAll(".nav-menu").forEach((menu) => {
        menu.classList.remove("is-open");
    });

    document.querySelectorAll(".mobile-menu-toggle").forEach((button) => {

        button.setAttribute("aria-expanded", "false");

        button.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

}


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


document.addEventListener("click", (event) => {

    const insideMenu = event.target.closest(".nav-menu");

    const insideToggle = event.target.closest(".mobile-menu-toggle");

    if (!insideMenu && !insideToggle) {
        closeAllMenus();
    }

});


/* =====================================================
   09. APPLY ROUTE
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

    if (!routeChanged) {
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


    /* Update title */

    document.title = pageTitles[route];


    /* Horizontal position */

    updateHorizontalPosition();


    /* Main navbar */

    updateMainNavigation(destinationPage);


    /* Global footer */

    updateFooter(route);


    /* Accessibility */

    updateHorizontalAccessibility();


    /* Nested About transition */

    updateAboutView(
        route === "about-details"
            ? "details"
            : "intro"
    );

    updateBackToTop();


    /* Close mobile menu */

    closeAllMenus();


    /* Focus destination */

    if (focusDestination) {

        let destination;

        if (route === "about-details") {
            destination = aboutDetails;
        } else {
            destination = document.getElementById(
                `page-${destinationPage}`
            );
        }

        destination?.focus({
            preventScroll: true
        });

    }

}


/* =====================================================
   10. INITIALIZE NAVIGATION
===================================================== */

function initializeNavigation() {

    if (
        !pageViewport ||
        !pageTrack ||
        !aboutTrack ||
        document.querySelectorAll(".page-panel").length !== 3
    ) {

        console.error(
            "Portfolio initialization failed. Check the page structure."
        );

        return;

    }

    const initialRoute = getRouteFromHash();

    currentRoute = initialRoute;

    currentPage = getParentPage(initialRoute);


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
    updateFooter(initialRoute);
    updateHorizontalAccessibility();

    updateAboutView(
        initialRoute === "about-details"
            ? "details"
            : "intro"
    );

    updateBackToTop();

}


/* =====================================================
   11. MAIN NAVIGATION CLICK
===================================================== */

document.addEventListener("click", (event) => {

    const routeTrigger = event.target.closest(
        "[data-route-target]"
    );

    if (!routeTrigger) {
        return;
    }

    event.preventDefault();

    const destination = routeTrigger.dataset.routeTarget;

    applyRoute(destination, {
        pushHistory: true,
        focusDestination: true
    });

});


/* =====================================================
   12. ABOUT VIEW TRANSITION
===================================================== */

document.addEventListener("click", (event) => {

    const aboutTrigger = event.target.closest(
        "[data-about-view]"
    );

    if (!aboutTrigger) {
        return;
    }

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

});


/* =====================================================
   13. BROWSER BACK / FORWARD
===================================================== */

window.addEventListener("popstate", () => {

    const destination = getRouteFromHash();

    applyRoute(destination, {
        pushHistory: false,
        focusDestination: true
    });

});


window.addEventListener("resize", () => {

    updateHorizontalPosition();

    closeAllMenus();

});


/* =====================================================
   14. ABOUT ANCHOR NAVIGATION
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
        const wasActive = link.classList.contains("active");

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
            if (!wasActive) {
                centerActiveAboutAnchor(link);
            }
        } else {
            link.removeAttribute("aria-current");
        }

    });

}


function centerActiveAboutAnchor(link) {

    if (window.innerWidth > 700) {
        return;
    }

    const container = link.closest(".anchor-nav-links");

    if (!container) {
        return;
    }

    const linkRect = link.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const left =
        container.scrollLeft +
        linkRect.left -
        containerRect.left -
        (container.clientWidth - linkRect.width) / 2;

    container.scrollTo({
        left,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });

}


/* Navigate to a subsection */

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

            behavior: reducedMotionQuery.matches
                ? "auto"
                : "smooth"

        });


        updateActiveAboutAnchor(targetId);

    });

});


/* Update active anchor on scroll */

function updateAboutAnchorOnScroll() {

    if (
        currentRoute !== "about-details" ||
        !detailsScroll
    ) {
        return;
    }

    const scrollRect = detailsScroll.getBoundingClientRect();

    const stickyHeight =
        detailsScroll.querySelector(".details-anchor-nav")?.offsetHeight || 0;

    const activationPoint =
        scrollRect.top + stickyHeight + 30;

    let activeSection = aboutSections[0];


    aboutSections.forEach((section) => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= activationPoint) {
            activeSection = section;
        }

    });


    const isAtBottom =
        detailsScroll.scrollTop + detailsScroll.clientHeight >=
        detailsScroll.scrollHeight - 10;

    if (isAtBottom && aboutSections.length > 0) {
        activeSection = aboutSections[aboutSections.length - 1];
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


initializeNavigation();


/* =====================================================
   15. THEME MANAGEMENT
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
        // Theme remains available for current session.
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


/* All theme buttons share one global theme */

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


/* Follow OS preference when no manual selection exists */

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
   16. CONTACT RENDERING
===================================================== */

const contactIcons = {

    email: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8"
             stroke-linecap="round" stroke-linejoin="round"
             aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2"></rect>
            <path d="m3 7 9 6 9-6"></path>
        </svg>
    `,

    linkedin: `
        <svg viewBox="0 0 24 24" fill="currentColor"
             aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.5 10H6v8h2.5v-8ZM7.25 6.5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM18 13.3c0-2.4-1.3-3.5-3-3.5-1.4 0-2.1.8-2.4 1.3V10H10v8h2.5v-4.1c0-1.1.2-2.1 1.5-2.1s1.4 1.2 1.4 2.2V18H18v-4.7Z"/>
        </svg>
    `,

    github: `
        <svg viewBox="0 0 24 24" fill="currentColor"
             aria-hidden="true">
            <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.75-.24.75-.53v-2.03c-3.07.67-3.72-1.3-3.72-1.3-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14 1 .1.3 2.09 3.08 1.53.1-.72.4-1.21.72-1.49-2.45-.28-5.03-1.23-5.03-5.48 0-1.21.43-2.2 1.14-2.97-.12-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.56 0c2.12-1.43 3.04-1.13 3.04-1.13.61 1.52.23 2.64.12 2.92.71.77 1.14 1.76 1.14 2.97 0 4.26-2.58 5.2-5.04 5.48.4.35.75 1.02.75 2.06V22c0 .29.2.63.75.53A11.1 11.1 0 0 0 12 .9Z"/>
        </svg>
    `,

    website: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8"
             stroke-linecap="round" stroke-linejoin="round"
             aria-hidden="true">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path>
        </svg>
    `,

    whatsapp: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8"
             stroke-linecap="round" stroke-linejoin="round"
             aria-hidden="true">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.9 7.3L3 20l1.2-4.3a8.5 8.5 0 1 1 16.3-4.2Z"></path>
            <path d="M8.2 8.5c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.5.8-.5.2-1.2.3-2 .1-1-.2-2.2-.9-3.3-2-1.1-1.1-1.8-2.3-2-3.3-.2-.8-.1-1.5.1-2Z"></path>
        </svg>
    `

};


function renderContactLink({
    icon,
    title,
    description,
    href = "",
    external = false
}) {

    if (!href) {
        return "";
    }

    const iconHTML = contactIcons[icon] || "";
    const attributes = external ? externalLinkAttributes() : "";

    return `
        <a
            class="contact-link"
            href="${escapeHTML(href)}"
            aria-label="${escapeHTML(`${title}: ${description}`)}"
            ${attributes}
        >
            <span class="contact-link-icon">${iconHTML}</span>

            <span class="contact-link-text">
                <strong>${escapeHTML(title)}</strong>
                <span>${escapeHTML(description)}</span>
            </span>

            <span class="contact-link-arrow" aria-hidden="true">↗</span>
        </a>
    `;

}


function renderContact() {

    if (!contactLinks) {
        return;
    }

    const links = [
        {
            icon: "email",
            title: "Email",
            description: CONTACT.email,
            href: CONTACT.email ? `mailto:${CONTACT.email}` : ""
        },
        {
            icon: "whatsapp",
            title: "WhatsApp",
            description: CONTACT.whatsapp,
            href: CONTACT.whatsapp
                ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`
                : "",
            external: true
        }
    ];

    contactLinks.innerHTML = links
        .map(renderContactLink)
        .filter(Boolean)
        .join("");

}


renderContact();


/* =====================================================
   17. PROJECT DATA RENDERING
===================================================== */

function renderTextParagraphs(paragraphs = []) {

    if (!paragraphs.length) {

        return `
            <div class="project-empty-state">
                Project information will be added in a later update.
            </div>
        `;

    }

    return paragraphs.map((paragraph) => {

        return `
            <p class="project-detail-paragraph">
                ${escapeHTML(paragraph)}
            </p>
        `;

    }).join("");

}


function renderDetailSection(number, title, content) {

    return `
        <section class="project-detail-section">

            <div class="project-detail-heading">

                <span class="project-detail-number">
                    ${number}
                </span>

                <h3>${escapeHTML(title)}</h3>

            </div>

            <div class="project-detail-body">
                ${content}
            </div>

        </section>
    `;

}


/* Features */

function renderFeatures(features = []) {

    if (!features.length) {

        return `
            <div class="project-empty-state">
                Feature descriptions will be added when the
                project documentation is ready.
            </div>
        `;

    }

    return `
        <div class="project-feature-list">

            ${features.map((feature) => `

                <article class="project-feature">

                    <span class="project-feature-icon">
                        ↗
                    </span>

                    <div class="project-feature-content">

                        <h4>${escapeHTML(feature.title)}</h4>

                        <p>
                            ${escapeHTML(feature.description)}
                        </p>

                    </div>

                </article>

            `).join("")}

        </div>
    `;

}


/* Contributions */

function renderContributions(contributions = []) {

    if (!contributions.length) {

        return `
            <div class="project-empty-state">
                Individual contributions will be documented
                in a later update.
            </div>
        `;

    }

    return `
        <div class="project-contribution-list">

            ${contributions.map((item) => `

                <div class="project-contribution-item">
                    ${escapeHTML(item)}
                </div>

            `).join("")}

        </div>
    `;

}


/* Technologies */

function renderTechnologies(technologies = []) {

    if (!technologies.length) {

        return `
            <div class="project-empty-state">
                Technology stack information will be added later.
            </div>
        `;

    }

    return `
        <div class="project-technologies">

            ${technologies.map((technology) => `

                <span class="project-technology">

                    ${technology.icon ? `
                        <img
                            src="${escapeHTML(technology.icon)}"
                            alt=""
                            loading="lazy"
                        >
                    ` : ""}

                    ${escapeHTML(technology.name)}

                </span>

            `).join("")}

        </div>
    `;

}


/* Project links */

function renderProjectLinks(links = {}) {

    const availableLinks = [];

    if (links.github) {

        availableLinks.push(`
            <a
                class="project-link"
                href="${escapeHTML(links.github)}"
                ${externalLinkAttributes()}
            >
                GitHub Repository ↗
            </a>
        `);

    }

    if (links.demo) {

        availableLinks.push(`
            <a
                class="project-link"
                href="${escapeHTML(links.demo)}"
                ${externalLinkAttributes()}
            >
                Live Demo ↗
            </a>
        `);

    }


    if (!availableLinks.length) {

        return `
            <div class="project-empty-state">
                Project links will be available in a later update.
            </div>
        `;

    }

    return `
        <div class="project-links">
            ${availableLinks.join("")}
        </div>
    `;

}


/* =====================================================
   18. PROJECT GALLERY RENDERING
===================================================== */

function renderGalleryMarkup(gallery = []) {

    const galleryItems = gallery.length
        ? gallery
        : [
            {
                src: "",
                caption: "Project preview"
            }
        ];


    return `

        <div class="project-gallery">

            <div class="gallery-main">

                <div class="gallery-placeholder" id="galleryPlaceholder">

                    <div class="gallery-placeholder-icon">

                        <svg viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="1.7"
                             stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="3"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <path d="m21 15-5-5L5 21"></path>
                        </svg>

                    </div>

                    <span class="gallery-placeholder-label">
                        PROJECT PREVIEW
                    </span>

                    <span class="gallery-placeholder-index" id="galleryPlaceholderIndex">
                        SCREENSHOT 01
                    </span>

                </div>


                <img
                    id="galleryImage"
                    class="gallery-image"
                    alt=""
                    hidden
                >


                <button
                    type="button"
                    class="gallery-control gallery-previous"
                    id="galleryPrevious"
                    aria-label="Previous image"
                >
                    <svg viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="1.8"
                         stroke-linecap="round" stroke-linejoin="round"
                         aria-hidden="true">
                        <path d="m15 18-6-6 6-6"></path>
                    </svg>
                </button>


                <button
                    type="button"
                    class="gallery-control gallery-next"
                    id="galleryNext"
                    aria-label="Next image"
                >
                    <svg viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="1.8"
                         stroke-linecap="round" stroke-linejoin="round"
                         aria-hidden="true">
                        <path d="m9 18 6-6-6-6"></path>
                    </svg>
                </button>


                <span class="gallery-counter" id="galleryCounter">
                    01 / 01
                </span>

            </div>


            <p class="gallery-caption" id="galleryCaption">
                Project preview
            </p>


            <div class="gallery-thumbnails" id="galleryThumbnails">

                ${galleryItems.map((item, index) => `

                    <button
                        type="button"
                        class="gallery-thumbnail ${index === 0 ? "active" : ""}"
                        data-gallery-index="${index}"
                        aria-label="Show image ${index + 1}: ${escapeHTML(item.caption)}"
                        aria-pressed="${index === 0}"
                    >

                        <span class="gallery-thumbnail-preview">

                            ${item.src ? `
                                <img
                                    class="gallery-thumbnail-image"
                                    src="${escapeHTML(item.src)}"
                                    alt=""
                                    loading="lazy"
                                >
                            ` : ""}

                            ${String(index + 1).padStart(2, "0")}

                        </span>

                        <span class="gallery-thumbnail-label">
                            ${escapeHTML(item.caption)}
                        </span>

                    </button>

                `).join("")}

            </div>

        </div>

    `;

}


/* =====================================================
   19. RENDER PROJECT MODAL
===================================================== */

function renderProjectModal(project) {

    if (
        !project ||
        !modalTitle ||
        !projectModalContent
    ) {
        return;
    }


    modalCategory.textContent = `PROJECT / ${project.category}`;

    modalTitle.textContent = project.title;

    modalSubtitle.textContent = project.subtitle;


    /* Tags */

    modalTags.innerHTML = (project.tags || [])
        .map((tag) => `
            <span class="modal-tag">
                ${escapeHTML(tag)}
            </span>
        `)
        .join("");


    /* Build the case study */

    projectModalContent.innerHTML = `

        ${renderDetailSection(
            "01",
            "Overview",
            renderTextParagraphs(project.overview)
        )}


        ${renderDetailSection(
            "02",
            "Problem",
            renderTextParagraphs(project.problem)
        )}


        ${renderDetailSection(
            "03",
            "Solution",
            renderTextParagraphs(project.solution)
        )}


        ${renderDetailSection(
            "04",
            "Key Features",
            renderFeatures(project.features)
        )}


        ${renderDetailSection(
            "05",
            "My Contribution",
            renderContributions(project.contributions)
        )}


        ${renderDetailSection(
            "06",
            "Technologies",
            renderTechnologies(project.technologies)
        )}


        ${renderDetailSection(
            "07",
            "Gallery",
            renderGalleryMarkup(project.gallery)
        )}


        ${renderDetailSection(
            "08",
            "Project Links",
            renderProjectLinks(project.links)
        )}

    `;


    activeGalleryIndex = 0;

    updateGalleryItem(0);

}


/* =====================================================
   20. GALLERY CAROUSEL
===================================================== */

function getActiveGallery() {

    if (!activeProject) {
        return [];
    }

    return activeProject.gallery?.length
        ? activeProject.gallery
        : [
            {
                src: "",
                caption: "Project preview"
            }
        ];

}


function updateGalleryItem(index) {

    const gallery = getActiveGallery();

    if (!gallery.length) {
        return;
    }


    activeGalleryIndex =
        (index + gallery.length) % gallery.length;

    const item = gallery[activeGalleryIndex];


    const image = document.getElementById("galleryImage");

    const placeholder = document.getElementById("galleryPlaceholder");

    const placeholderIndex = document.getElementById(
        "galleryPlaceholderIndex"
    );

    const counter = document.getElementById("galleryCounter");

    const caption = document.getElementById("galleryCaption");

    const thumbnails = document.querySelectorAll(
        ".gallery-thumbnail"
    );

    const previousButton = document.getElementById("galleryPrevious");
    const nextButton = document.getElementById("galleryNext");


    if (!image || !placeholder) {
        return;
    }


    /* Reset image state */

    image.classList.remove("is-loaded");

    image.hidden = true;

    placeholder.hidden = false;


    /* Placeholder content */

    if (placeholderIndex) {
        placeholderIndex.textContent =
            `SCREENSHOT ${String(activeGalleryIndex + 1).padStart(2, "0")}`;
    }


    /* Caption */

    if (caption) {
        caption.textContent = item.caption;
    }


    /* Counter */

    if (counter) {

        counter.textContent =
            `${String(activeGalleryIndex + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`;

    }


    /* Load actual screenshot when available */

    if (item.src) {

        image.alt = item.caption;

        image.onload = () => {

            image.hidden = false;
            image.classList.add("is-loaded");

            placeholder.hidden = true;

        };

        image.onerror = () => {

            image.hidden = true;

            image.classList.remove("is-loaded");

            placeholder.hidden = false;

        };

        image.hidden = false;
        image.src = item.src;

    } else {

        image.removeAttribute("src");

    }


    /* Thumbnail active state */

    thumbnails.forEach((thumbnail, thumbnailIndex) => {

        const isActive =
            thumbnailIndex === activeGalleryIndex;

        thumbnail.classList.toggle("active", isActive);

        thumbnail.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });


    /* Navigation controls */

    const canNavigate = gallery.length > 1;

    if (previousButton) {
        previousButton.disabled = !canNavigate;
    }

    if (nextButton) {
        nextButton.disabled = !canNavigate;
    }

}


function changeGallery(direction) {

    if (!modalIsOpen) {
        return;
    }

    updateGalleryItem(activeGalleryIndex + direction);

}


function initializeGalleryControls() {

    projectModalContent.addEventListener("click", (event) => {

        const thumbnail = event.target.closest(
            "[data-gallery-index]"
        );

        if (thumbnail) {

            const index = Number(thumbnail.dataset.galleryIndex);

            if (Number.isInteger(index)) {
                updateGalleryItem(index);
            }

        }

    });

}


initializeGalleryControls();


/* Previous / Next buttons */

projectModalContent.addEventListener("click", (event) => {

    if (event.target.closest("#galleryPrevious")) {
        changeGallery(-1);
    }

    if (event.target.closest("#galleryNext")) {
        changeGallery(1);
    }

});


/* =====================================================
   21. PROJECT MODAL OPEN
===================================================== */

function getModalFocusableElements() {

    return [
        ...projectModalDialog.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
    ].filter((element) => {

        return !element.hasAttribute("hidden") &&
            element.getAttribute("aria-hidden") !== "true";

    });

}


function setBackgroundInert(isInert) {

    const header = document.querySelector(".site-header");

    if (header) {
        header.inert = isInert;
    }

    if (pageViewport) {
        pageViewport.inert = isInert;
    }


}


function openProjectModal(projectId, triggerElement) {

    const project = PROJECTS[projectId];

    if (!project || !projectModal || modalIsOpen) {
        return;
    }


    activeProject = project;

    lastFocusedElement = triggerElement || document.activeElement;

    modalIsOpen = true;


    /* Render project information */

    renderProjectModal(project);


    /* Activate modal */

    clearTimeout(modalCloseTimer);

    projectModal.hidden = false;

    projectModal.setAttribute("aria-hidden", "false");

    projectModal.classList.remove("is-closing");


    /* Prevent interaction with background */

    setBackgroundInert(true);


    /* Trigger fade and scale animation */

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            /* Start each project detail at the top after it is visible. */
            if (projectModalScroll) {
                projectModalScroll.scrollTop = 0;
            }

            projectModal.classList.add("is-open");

            projectModalDialog.focus({
                preventScroll: true
            });

        });

    });

}


/* =====================================================
   22. PROJECT MODAL CLOSE
===================================================== */

function closeProjectModal() {

    if (!modalIsOpen || !projectModal) {
        return;
    }


    modalIsOpen = false;

    projectModal.classList.remove("is-open");

    projectModal.classList.add("is-closing");


    const delay = reducedMotionQuery.matches
        ? 0
        : 300;


    modalCloseTimer = window.setTimeout(() => {

        projectModal.hidden = true;

        projectModal.setAttribute("aria-hidden", "true");

        projectModal.classList.remove("is-closing");


        /* Re-enable the background */

        setBackgroundInert(false);


        /* Restore focus to original card */

        if (lastFocusedElement && lastFocusedElement.isConnected) {

            lastFocusedElement.focus({
                preventScroll: true
            });

        }


        activeProject = null;

    }, delay);

}


/* =====================================================
   23. PROJECT CARD EVENT
===================================================== */

document.querySelectorAll("[data-project-id]").forEach((card) => {

    card.addEventListener("click", () => {

        openProjectModal(
            card.dataset.projectId,
            card
        );

    });

});


/* =====================================================
   24. MODAL CLOSE BUTTONS / BACKDROP
===================================================== */

projectModal?.addEventListener("click", (event) => {

    if (event.target.closest("[data-modal-close]")) {
        closeProjectModal();
    }

});


modalCloseButton?.addEventListener("click", () => {
    closeProjectModal();
});


/* =====================================================
   25. MODAL KEYBOARD ACCESSIBILITY
===================================================== */

document.addEventListener("keydown", (event) => {

    if (!modalIsOpen) {
        return;
    }


    /* Escape closes modal */

    if (event.key === "Escape") {

        event.preventDefault();

        closeProjectModal();

        return;

    }


    /* Arrow keys control gallery */

    if (event.key === "ArrowRight") {

        const activeElement = document.activeElement;

        const isTextInput =
            activeElement.matches("input, textarea, select");

        if (!isTextInput) {
            event.preventDefault();
            changeGallery(1);
        }

    }


    if (event.key === "ArrowLeft") {

        const activeElement = document.activeElement;

        const isTextInput =
            activeElement.matches("input, textarea, select");

        if (!isTextInput) {
            event.preventDefault();
            changeGallery(-1);
        }

    }


    /* Focus trap */

    if (event.key === "Tab") {

        const focusable = getModalFocusableElements();

        if (!focusable.length) {
            event.preventDefault();
            projectModalDialog.focus();
            return;
        }

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];


        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();
            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();
            firstElement.focus();

        }

    }

});


/* =====================================================
   26. PROFILE IMAGE FALLBACK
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


document.querySelectorAll("[data-profile-image]").forEach((image) => {
    setupProfileImage(image);
});


/* =====================================================
   27. TECHNOLOGY ICON FALLBACK
===================================================== */

document.addEventListener("error", (event) => {

    if (event.target.matches(".technology-item img, .project-technology img")) {

        event.target.hidden = true;

    }

}, true);


/* =====================================================
   28. COPYRIGHT YEAR
===================================================== */

document.querySelectorAll("[data-current-year]").forEach((element) => {

    element.textContent = new Date().getFullYear();

});


/* =====================================================
   29. INITIAL ABOUT STATE
===================================================== */

updateActiveAboutAnchor("education");
