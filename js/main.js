/*==================================================
            DOM LOADED
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeLoader();
    initializeNavbar();
    initializeMobileMenu();
    initializeProgressBar();
    initializeSmoothScroll();
    initializeActiveLinks();
    initializeBackToTop();

});

/*==================================================
                LOADER
==================================================*/

function initializeLoader() {

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.remove();

        }, 500);

    });

}

/*==================================================
            STICKY NAVBAR
==================================================*/

function initializeNavbar() {

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });

}

/*==================================================
            MOBILE MENU
==================================================*/

function initializeMobileMenu() {

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navLinks.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}

/*==================================================
        SCROLL PROGRESS BAR
==================================================*/

function initializeProgressBar() {

    const progressBar = document.getElementById("progress-bar");

    window.addEventListener("scroll", () => {

        const scrollTop = window.pageYOffset;

        const documentHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (scrollTop / documentHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}

/*==================================================
            SMOOTH SCROLL
==================================================*/

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target =
                document.querySelector(this.getAttribute("href"));

            if (!target) return;

            window.scrollTo({

                top: target.offsetTop - 90,

                behavior: "smooth"

            });

        });

    });

}

/*==================================================
        ACTIVE NAVIGATION LINK
==================================================*/

function initializeActiveLinks() {

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            const sectionHeight = section.offsetHeight;

            if (pageYOffset >= sectionTop &&
                pageYOffset < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

}

/*==================================================
            BACK TO TOP
==================================================*/

function initializeBackToTop() {

    const topBtn = document.getElementById("topBtn");

    if (!topBtn) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.style.opacity = "1";
            topBtn.style.visibility = "visible";

        } else {

            topBtn.style.opacity = "0";
            topBtn.style.visibility = "hidden";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
/*==================================================
            INITIALIZE PART 2
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeCounter();
    initializeReveal();
    initializeFAQ();
    initializeContactForm();
    initializeLazyImages();

});

/*==================================================
            ANIMATED COUNTERS
==================================================*/

function initializeCounter() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.ceil(target / 80);

            const updateCounter = () => {

                current += increment;

                if (current >= target) {

                    counter.innerText = target + "+";

                } else {

                    counter.innerText = current;

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

            obs.unobserve(counter);

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => observer.observe(counter));

}

/*==================================================
            SCROLL REVEAL
==================================================*/

function initializeReveal() {

    const elements = document.querySelectorAll(
        ".card,.stat-card,.about-content,.about-image,.section-heading,.faq-item,.contact-form"
    );

    elements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(60px)";
        element.style.transition = "all .8s ease";

    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: .15

    });

    elements.forEach(element => observer.observe(element));

}

/*==================================================
                FAQ
==================================================*/

function initializeFAQ() {

    const items = document.querySelectorAll(".faq-item");

    items.forEach(item => {

        const answer = item.querySelector("p");

        if (!answer) return;

        answer.style.maxHeight = "0";
        answer.style.overflow = "hidden";
        answer.style.transition = ".4s";

        item.addEventListener("click", () => {

            const open = item.classList.contains("active");

            items.forEach(i => {

                i.classList.remove("active");

                const p = i.querySelector("p");

                if (p) {

                    p.style.maxHeight = "0";

                }

            });

            if (!open) {

                item.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });

}

/*==================================================
        CONTACT FORM
==================================================*/

function initializeContactForm() {

    const form = document.querySelector(".contact-form");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll(
            "input[required],textarea,select"
        );

        let valid = true;

        inputs.forEach(input => {

            if (input.hasAttribute("required") &&
                input.value.trim() === "") {

                input.style.borderColor = "red";

                valid = false;

            } else {

                input.style.borderColor = "#2563eb";

            }

        });

        if (!valid) {

            alert("Please complete all required fields.");

            return;

        }

        showSuccessPopup();

        form.reset();

    });

}

/*==================================================
        SUCCESS POPUP
==================================================*/

function showSuccessPopup() {

    const popup = document.createElement("div");

    popup.innerHTML = `

    <div class="success-popup">

        <i class="fa-solid fa-circle-check"></i>

        <h3>Registration Successful</h3>

        <p>Thank you for contacting Junaid Fitness.</p>

    </div>

    `;

    document.body.appendChild(popup);

    const box = popup.querySelector(".success-popup");

    box.style.position = "fixed";
    box.style.top = "50%";
    box.style.left = "50%";
    box.style.transform = "translate(-50%,-50%)";
    box.style.background = "#08111d";
    box.style.padding = "40px";
    box.style.borderRadius = "20px";
    box.style.border = "1px solid #2563eb";
    box.style.textAlign = "center";
    box.style.zIndex = "999999";
    box.style.boxShadow = "0 25px 60px rgba(37,99,235,.35)";
    box.style.animation = "popup .4s ease";

    box.querySelector("i").style.fontSize = "4rem";
    box.querySelector("i").style.color = "#2563eb";

    setTimeout(() => {

        popup.remove();

    }, 2500);

}

/*==================================================
        LAZY LOAD IMAGES
==================================================*/

function initializeLazyImages() {

    const images = document.querySelectorAll("img");

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const image = entry.target;

            image.classList.add("loaded");

            obs.unobserve(image);

        });

    });

    images.forEach(img => observer.observe(img));

}

/*==================================================
            PARALLAX HERO
==================================================*/

// const hero = document.querySelector(".hero");

// window.addEventListener("scroll", () => {

//     if (!hero) return;

//     hero.style.backgroundPositionY =
//         window.scrollY * .35 + "px";

// });

/*==================================================
            BUTTON RIPPLE
==================================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/*==================================================
        PREVENT IMAGE DRAG
==================================================*/

document.querySelectorAll("img").forEach(img => {

    img.draggable = false;

});

/*==================================================
        WINDOW RESIZE
==================================================*/

window.addEventListener("resize", () => {

    document.documentElement.style.setProperty(
        "--vh",
        window.innerHeight * 0.01 + "px"
    );

});

window.dispatchEvent(new Event("resize"));