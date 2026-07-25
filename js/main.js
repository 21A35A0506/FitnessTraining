/*==================================================
PEAK PERFORMANCE
main.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================
    LOADER
    ==========================*/

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        if (loader) {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 600);

        }

    });

    /*==========================
    STICKY HEADER
    ==========================*/

    const header = document.querySelector(".header");

    function stickyHeader() {

        if (!header) return;

        if (window.scrollY > 60) {

            header.classList.add("active");

        } else {

            header.classList.remove("active");

        }

    }

    stickyHeader();

    window.addEventListener("scroll", stickyHeader);

    /*==========================
    SCROLL PROGRESS BAR
    ==========================*/

    const progressBar = document.getElementById("progress-bar");

    function updateProgress() {

        if (!progressBar) return;

        const scrollTop = window.scrollY;

        const height =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percent = (scrollTop / height) * 100;

        progressBar.style.width = percent + "%";

    }

    updateProgress();

    window.addEventListener("scroll", updateProgress);

    /*==========================
    BACK TO TOP
    ==========================*/

    const backToTop = document.querySelector(".back-to-top");

    function toggleBackButton() {

        if (!backToTop) return;

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    toggleBackButton();

    window.addEventListener("scroll", toggleBackButton);

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /*==========================
    MOBILE MENU
    ==========================*/

    const hamburger = document.querySelector(".hamburger");

    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            hamburger.classList.toggle("open");

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                hamburger.classList.remove("open");

            });

        });

    }

    /*==========================
    SMOOTH SCROLL
    ==========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

    /*==========================
    FAQ ACCORDION
    ==========================*/

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", () => {

            faqItems.forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove("active");

                }

            });

            item.classList.toggle("active");

        });

    });

});