/*==================================================
PEAK PERFORMANCE
counter.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    let started = false;

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        const duration = 2000;

        const startTime = performance.now();

        function update(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const value = Math.floor(progress * target);

            counter.textContent = value;

            if (progress < 1) {

                requestAnimationFrame(update);

            } else {

                counter.textContent = target;

            }

        }

        requestAnimationFrame(update);

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting && !started) {

                started = true;

                counters.forEach(counter => animateCounter(counter));

            }

        });

    }, {

        threshold: 0.4

    });

    observer.observe(counters[0]);

});