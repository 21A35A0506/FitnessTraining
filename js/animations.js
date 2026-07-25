/*==================================================
PEAK PERFORMANCE
animations.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================
    SCROLL REVEAL
    ==========================*/

    const revealElements = document.querySelectorAll(
        ".section, .service-card, .pricing-card, .testimonial-card, .why-card, .transformation-card"
    );

    revealElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(60px)";
        element.style.transition =
            "opacity .8s ease, transform .8s ease";

    });

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                revealObserver.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

    /*==========================
    STAGGER EFFECT
    ==========================*/

    const grids = document.querySelectorAll(
        ".services-grid,.pricing-grid,.why-grid,.testimonial-slider,.transformation-grid"
    );

    grids.forEach(grid => {

        [...grid.children].forEach((card, index) => {

            card.style.transitionDelay = `${index * 120}ms`;

        });

    });

    /*==========================
    HERO PARALLAX
    ==========================*/

    const heroImage = document.querySelector(".hero-image");

    window.addEventListener("scroll", () => {

        if (!heroImage) return;

        const offset = window.scrollY * 0.18;

        heroImage.style.transform =
            `translateY(${offset}px)`;

    });

    /*==========================
    FLOATING CARDS
    ==========================*/

    const floatingCards =
        document.querySelectorAll(".floating-card");

    floatingCards.forEach((card, index) => {

        let direction = index % 2 === 0 ? 1 : -1;

        let position = 0;

        setInterval(() => {

            position += direction;

            if (position > 8 || position < -8) {

                direction *= -1;

            }

            card.style.transform =
                `translateY(${position}px)`;

        }, 60);

    });

    /*==========================
    IMAGE TILT
    ==========================*/

    document.querySelectorAll(
        ".service-card,.transformation-card"
    ).forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect = card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                (x / rect.width - 0.5) * 10;

            const rotateX =
                -(y / rect.height - 0.5) * 10;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        });

    });

    /*==========================
    RIPPLE BUTTON EFFECT
    ==========================*/

    document.querySelectorAll(
        ".btn-primary,.btn-secondary"
    ).forEach(button => {

        button.addEventListener("click", e => {

            const ripple =
                document.createElement("span");

            ripple.className = "ripple";

            const rect =
                button.getBoundingClientRect();

            ripple.style.left =
                `${e.clientX - rect.left}px`;

            ripple.style.top =
                `${e.clientY - rect.top}px`;

            button.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

    /*==========================
    ACTIVE NAV LINK
    ==========================*/

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    function updateActiveNav() {

        let current = "";

        sections.forEach(section => {

            const top =
                section.offsetTop - 120;

            if (window.scrollY >= top) {

                current = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    updateActiveNav();

    window.addEventListener("scroll", updateActiveNav);

});