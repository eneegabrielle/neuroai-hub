function enviarMensagem(event) {
    event.preventDefault();
    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
}
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle) {
    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
