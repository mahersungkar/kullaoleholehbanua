/**
 * KULLA oleh-oleh banua - Main Script
 * Handles smooth scrolling and intersection observer for scroll animations.
 * Written with clean architecture and strict adherence to modern standards.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Scroll Animations (Intersection Observer)
    const initScrollAnimations = () => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Select elements to animate
        const animatedElements = document.querySelectorAll('.section-title, .product-card, .community-text, .img-frame, .overlap-img');
        
        animatedElements.forEach(el => {
            el.classList.add('fade-in-hidden');
            observer.observe(el);
        });
    };

    // 2. Header Scroll Effect
    const initHeaderScroll = () => {
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = 'var(--shadow-md)';
                header.style.background = 'rgba(250, 249, 246, 0.98)';
            } else {
                header.style.boxShadow = 'none';
                header.style.background = 'rgba(250, 249, 246, 0.9)';
            }
        });
    };

    // Initialize all modules
    initScrollAnimations();
    initHeaderScroll();
});
