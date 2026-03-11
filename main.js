document.addEventListener('DOMContentLoaded', () => {

    /* --- Scroll Reveal Animations --- */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Determine animation type based on class
                if (entry.target.classList.contains('bounce-in')) {
                    entry.target.classList.add('visible');
                } else if (entry.target.classList.contains('fade-up')) {
                    entry.target.classList.add('visible');
                } else {
                    // Default fallback if just data-scroll was added 
                    // though in HTML we defined classes on specific hero elements
                    // Let's add a generic fade-up for section elements with data-scroll
                    entry.target.classList.add('fade-up', 'visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial Hero Animations immediately (or let observer catch them if they are in viewport)
    const animElements = document.querySelectorAll('.bounce-in, .fade-up, [data-scroll]');
    animElements.forEach(el => scrollObserver.observe(el));

    /* --- 3D Tilt Initialization --- */
    // Using VanillaTilt which was included via CDN in index.html
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.05
        });
    } else {
        console.warn('VanillaTilt is not loaded.');
    }

    /* --- Smooth Scrolling for Navbar Links --- */
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* --- Navbar Scroll Effect --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(13, 15, 26, 0.9)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.8)';
        } else {
            navbar.style.background = 'rgba(13, 15, 26, 0.7)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        }
    });

});
