import { animate, stagger, inView } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

document.addEventListener('DOMContentLoaded', () => {
    // Scroll to works
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('.portfolio-section').scrollIntoView({ behavior: 'smooth' });
        });
        scrollIndicator.style.cursor = 'pointer';
    }

    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach(card => {
        const video = card.querySelector('video');
        card.addEventListener('mouseenter', () => {
            if (video) video.play().catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
            if (video) video.pause();
        });
    });

    // Global hook for the inline script in index.html to trigger depth animation
    window.applyDepthEffect = (active) => {
        if (active) {
            animate([".hero", ".portfolio-section", ".site-footer"], 
                { scale: 0.95, opacity: 0.4, filter: "blur(10px)" }, 
                { duration: 0.5, easing: "ease-out" }
            );
        } else {
            animate([".hero", ".portfolio-section", ".site-footer"], 
                { scale: 1, opacity: 1, filter: "blur(0px)" }, 
                { duration: 0.4, easing: "ease-out" }
            );
        }
    };

    // Entrance Animations
    document.querySelector(".navbar").style.opacity = 0;
    document.querySelector(".hero-title").style.opacity = 0;
    document.querySelector(".hero-subtitle").style.opacity = 0;
    document.querySelector(".hero-bio").style.opacity = 0;
    
    animate(".navbar", { y: [-100, 0], opacity: [0, 1] }, { duration: 0.8, easing: "ease-out" });
    animate(".hero-title", { y: [50, 0], opacity: [0, 1] }, { duration: 0.8, delay: 0.2 });
    animate(".hero-subtitle", { y: [30, 0], opacity: [0, 1] }, { duration: 0.8, delay: 0.4 });
    animate(".hero-bio", { y: [30, 0], opacity: [0, 1] }, { duration: 0.8, delay: 0.6 });
    animate(".scroll-indicator", { opacity: [0, 1] }, { duration: 1, delay: 1.2 });

    // Framer-style Scroll Animations for Grid
    document.querySelectorAll(".work-card").forEach(card => {
        card.style.opacity = 0;
        inView(card, ({ target }) => {
            animate(
                target,
                { opacity: [0, 1], y: [60, 0], scale: [0.95, 1] },
                { duration: 0.8, easing: [0.22, 1, 0.36, 1] }
            );
        }, { margin: "-50px" });
    });

    // Scroll Animation for Footer
    document.querySelectorAll(".site-footer *").forEach((el, i) => {
        if(el.tagName === 'DIV') return; // Skip containers
        el.style.opacity = 0;
        inView(el, ({ target }) => {
            animate(
                target,
                { opacity: [0, 1], y: [30, 0] },
                { duration: 0.7, delay: i * 0.05, easing: "ease-out" }
            );
        }, { margin: "-50px" });
    });
});
