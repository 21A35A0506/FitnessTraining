/*==================================================
PEAK PERFORMANCE
slider.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".testimonial-slider");

    if (!slider) return;

    const slides = [...slider.querySelectorAll(".testimonial-card")];

    if (slides.length <= 1) return;

    let current = 0;
    let autoSlide;

    /*==========================
    CREATE WRAPPER
    ==========================*/

    slider.style.display = "flex";
    slider.style.transition = "transform .7s ease";
    slider.style.willChange = "transform";

    slides.forEach(slide => {

        slide.style.minWidth = "100%";

    });

    slider.parentElement.style.overflow = "hidden";

    /*==========================
    DOTS
    ==========================*/

    const dotsContainer = document.createElement("div");

    dotsContainer.className = "slider-dots";

    slides.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.className = "slider-dot";

        if (index === 0) {

            dot.classList.add("active");

        }

        dot.addEventListener("click", () => {

            goToSlide(index);

        });

        dotsContainer.appendChild(dot);

    });

    slider.parentElement.appendChild(dotsContainer);

    /*==========================
    BUTTONS
    ==========================*/

    const prev = document.createElement("button");

    prev.className = "slider-btn prev";

    prev.innerHTML = "❮";

    const next = document.createElement("button");

    next.className = "slider-btn next";

    next.innerHTML = "❯";

    slider.parentElement.appendChild(prev);

    slider.parentElement.appendChild(next);

    prev.addEventListener("click", previousSlide);

    next.addEventListener("click", nextSlide);

    /*==========================
    FUNCTIONS
    ==========================*/

    function updateDots() {

        document.querySelectorAll(".slider-dot").forEach((dot, i) => {

            dot.classList.toggle("active", i === current);

        });

    }

    function goToSlide(index) {

        current = index;

        slider.style.transform = `translateX(-${current * 100}%)`;

        updateDots();

    }

    function nextSlide() {

        current++;

        if (current >= slides.length) {

            current = 0;

        }

        goToSlide(current);

    }

    function previousSlide() {

        current--;

        if (current < 0) {

            current = slides.length - 1;

        }

        goToSlide(current);

    }

    /*==========================
    AUTO PLAY
    ==========================*/

    function startAutoSlide() {

        autoSlide = setInterval(nextSlide, 5000);

    }

    function stopAutoSlide() {

        clearInterval(autoSlide);

    }

    startAutoSlide();

    slider.parentElement.addEventListener("mouseenter", stopAutoSlide);

    slider.parentElement.addEventListener("mouseleave", startAutoSlide);

    /*==========================
    TOUCH SUPPORT
    ==========================*/

    let startX = 0;

    slider.addEventListener("touchstart", e => {

        startX = e.touches[0].clientX;

    });

    slider.addEventListener("touchend", e => {

        const endX = e.changedTouches[0].clientX;

        const diff = startX - endX;

        if (Math.abs(diff) < 40) return;

        if (diff > 0) {

            nextSlide();

        } else {

            previousSlide();

        }

    });

});