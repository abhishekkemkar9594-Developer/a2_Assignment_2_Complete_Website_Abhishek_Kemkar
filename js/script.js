/*
Author: Abhishek Kemkar
File: script.js
Date: 26/11/2025
*/

// Mobile Menu Toggle

document.addEventListener("DOMContentLoaded", () => {

    const menuIcon = document.getElementById("menu-icon");
    const menuLinks = document.getElementById("menu-links");

    // Only activate toggle if mobile elements exist
    if (menuIcon && menuLinks) {
        menuIcon.addEventListener("click", () => {
            // Toggle the visibility by switching display
            if (menuLinks.style.display === "block") {
                menuLinks.style.display = "none";
            } else {
                menuLinks.style.display = "block";
            }
        });
    }

    // Booking Form Validation

    const form = document.getElementById("booking-form");

    if (form) {  // Only run validation on the booking page
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let valid = true;

            const showError = (id, message) => {
                document.getElementById(id).textContent = message;
                valid = false;
            };

            const clearErrors = () => {
                document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
            };

            clearErrors();

            // Get fields
            const fullname = document.getElementById("fullname").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const treatment = document.getElementById("treatment").value;

            // Full Name
            if (fullname.length < 3) {
                showError("fullname-error", "Please enter your full name.");
            }

            // Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.match(emailPattern)) {
                showError("email-error", "Enter a valid email address.");
            }

            // Phone
            const phonePattern = /^[0-9\s+\-()]{8,}$/;
            if (!phone.match(phonePattern)) {
                showError("phone-error", "Enter a valid phone number.");
            }

            // Date
            if (!date) {
                showError("date-error", "Please choose a date.");
            }

            // Time
            if (!time) {
                showError("time-error", "Please select a preferred time.");
            }

            // Treatment
            if (treatment === "") {
                showError("treatment-error", "Please select a treatment.");
            }

            // Final check
            if (valid) {
                alert("Thank you! Your appointment request has been submitted. Our team will contact you soon.");
                form.reset();
            }
        });
    }

});
