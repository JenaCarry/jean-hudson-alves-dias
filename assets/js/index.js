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
