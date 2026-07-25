/*==================================================
PEAK PERFORMANCE
form.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".premium-form");

    if (!form) return;

    const submitBtn = form.querySelector("button[type='submit']");

    /*=================================
    HELPERS
    =================================*/

    function showError(input, message) {

        removeError(input);

        input.style.borderColor = "#ff4d4f";

        const error = document.createElement("small");

        error.className = "input-error";

        error.style.color = "#ff4d4f";

        error.style.display = "block";

        error.style.marginTop = "8px";

        error.textContent = message;

        input.parentElement.appendChild(error);

    }

    function removeError(input) {

        input.style.borderColor = "";

        const error = input.parentElement.querySelector(".input-error");

        if (error) {

            error.remove();

        }

    }

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

    function validatePhone(phone) {

        return /^[6-9]\d{9}$/.test(phone);

    }

    /*=================================
    LIVE VALIDATION
    =================================*/

    form.querySelectorAll("input, textarea, select").forEach(field => {

        field.addEventListener("input", () => {

            removeError(field);

        });

    });

    /*=================================
    SUBMIT
    =================================*/

    form.addEventListener("submit", e => {

        e.preventDefault();

        let valid = true;

        const name =
            form.querySelector("input[type='text']");

        const phone =
            form.querySelector("input[type='tel']");

        const email =
            form.querySelector("input[type='email']");

        const goal =
            form.querySelector("select");

        if (name.value.trim().length < 3) {

            showError(name, "Enter your full name.");

            valid = false;

        }

        if (!validatePhone(phone.value.trim())) {

            showError(phone, "Enter a valid 10-digit mobile number.");

            valid = false;

        }

        if (!validateEmail(email.value.trim())) {

            showError(email, "Enter a valid email.");

            valid = false;

        }

        if (goal.selectedIndex === -1) {

            showError(goal, "Select your fitness goal.");

            valid = false;

        }

        if (!valid) return;

        /*=============================
        LOADING
        =============================*/

        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;

        submitBtn.innerHTML = "Submitting...";

        setTimeout(() => {

            submitBtn.disabled = false;

            submitBtn.innerHTML = originalText;

            alert(
                "Thank you! Your consultation request has been submitted successfully."
            );

            form.reset();

        }, 1800);

    });

});