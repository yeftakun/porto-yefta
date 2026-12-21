
/* =====================================================
   YEFTA ASYEL PORTFOLIO
   Scroll Reveal Animations
===================================================== */


/* Respect visitor motion preferences */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const revealElements = document.querySelectorAll(".reveal");


/* =====================================================
   01. REVEAL OBSERVER
===================================================== */

if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion
) {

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
            threshold: 0.10,
            rootMargin: "0px 0px -30px 0px"
        }
    );


    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    /* Fallback for older browsers and reduced motion */

    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

}
