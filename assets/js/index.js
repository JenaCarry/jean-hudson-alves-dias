const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Função responsável por alternar entre os temas claro e escuro
const toggleTheme = () => {
    // Adiciona ou remove a classe "dark" do elemento html
    htmlElement.classList.toggle("dark");

    // Salva a preferência do usuário no localStorage para manter o tema ao recarregar a página
    if (htmlElement.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};

// Adiciona o evento de clique ao botão de alterar tema
themeToggleBtn.addEventListener("click", toggleTheme);

// Evento acionado quando a página termina de carregar
window.addEventListener("load", () => {
    // Recupera o tema salvo anteriormente no navegador
    const currentTheme = localStorage.getItem("theme");

    // Verifica a preferência de cor do sistema operacional do usuário
    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;

    // Aplica o tema escuro se estiver salvo no localStorage ou se for a preferência do sistema
    if (currentTheme === "dark" || (!currentTheme && systemPrefersDark)) {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }
});

// Adiciona o evento de clique ao menu hambúrguer (mobile)
menuToggle.addEventListener("click", (event) => {
    // Evita que o clique se propague e feche o menu imediatamente
    event.stopPropagation(); 

    // Alterna a classe "active" para mostrar/esconder o menu
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Fecha o menu mobile ao clicar fora dele
document.addEventListener("click", (event) => {
    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
    }
});

// Fecha o menu mobile automaticamente ao clicar em qualquer link de navegação
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

// Seleção de elementos do formulário e do modal de contato
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const modal = document.getElementById("success-modal");
const closeModal = document.getElementById("close-modal");
const errorMessage = document.querySelector(".error-message");

// Função que utiliza Regex para validar o formato do email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Evento de submissão do formulário de contato
form.addEventListener("submit", (e) => {
    // Impede o comportamento padrão de recarregar a página ao enviar
    e.preventDefault(); 

    const email = emailInput.value.trim();

    // Valida o email inserido. Se for inválido, exibe mensagem de erro e interrompe o envio
    if (!validateEmail(email)) {
        errorMessage.textContent = "Digite um email válido.";
        return;
    }

    // Limpa a mensagem de erro se o email for válido
    errorMessage.textContent = "";

    // Simula o envio exibindo o modal de confirmação
    modal.classList.add("show");

    // Limpa todos os campos do formulário após a validação e "envio"
    form.reset();
});

// Evento para fechar o modal de sucesso ao clicar no botão "Fechar"
closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});
