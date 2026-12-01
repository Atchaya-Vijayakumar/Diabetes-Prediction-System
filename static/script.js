// ===============================
// Diabetes Prediction System
// script.js
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        const age = parseFloat(document.querySelector("[name='age']").value);
        const bmi = parseFloat(document.querySelector("[name='bmi']").value);
        const hba1c = parseFloat(document.querySelector("[name='hba1c']").value);
        const glucose = parseFloat(document.querySelector("[name='glucose']").value);

        // Age Validation
        if (isNaN(age) || age < 1 || age > 120) {
            alert("Please enter a valid age (1 - 120).");
            e.preventDefault();
            return;
        }

        // BMI Validation
        if (isNaN(bmi) || bmi < 10 || bmi > 70) {
            alert("Please enter a valid BMI (10 - 70).");
            e.preventDefault();
            return;
        }

        // HbA1c Validation
        if (isNaN(hba1c) || hba1c < 3 || hba1c > 15) {
            alert("Please enter a valid HbA1c Level.");
            e.preventDefault();
            return;
        }

        // Blood Glucose Validation
        if (isNaN(glucose) || glucose < 50 || glucose > 400) {
            alert("Please enter a valid Blood Glucose Level.");
            e.preventDefault();
            return;
        }

        // Show loading state
        const btn = document.querySelector("button[type='submit']");
        btn.innerHTML = `
            <span class="spinner-border spinner-border-sm"></span>
            Predicting...
        `;
        btn.disabled = true;
    });

});


// ===============================
// Fade Animation for Result Card
// ===============================

window.addEventListener("load", () => {

    const card = document.querySelector(".card");

    if (card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 100);
    }

});


// ===============================
// Auto Scroll to Result
// ===============================

const resultCard = document.querySelector(".progress");

if (resultCard) {
    resultCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}