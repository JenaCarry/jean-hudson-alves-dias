const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

const toggleTheme = () => {
    htmlElement.classList.toggle("dark");

    if (htmlElement.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};

themeToggleBtn.addEventListener("click", toggleTheme);

window.addEventListener("load", () => {
    const currentTheme = localStorage.getItem("theme");

    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;

    if (currentTheme === "dark" || (!currentTheme && systemPrefersDark)) {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }
});

menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();

    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.addEventListener("click", (event) => {
    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
    }
});

// fechar ao clicar no link
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const modal = document.getElementById("success-modal");
const closeModal = document.getElementById("close-modal");
const errorMessage = document.querySelector(".error-message");

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
        errorMessage.textContent = "Digite um email válido.";
        return;
    }

    errorMessage.textContent = "";

    // Simular envio
    modal.classList.add("show");

    form.reset();
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});
