/**
 * Script do Portfólio - Pedro Bibiano
 * Funcionalidades: Menu Mobile, Dark Mode e Validação de Form
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Lógica do Menu Mobile (Hambúrguer) ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link de âncora
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- 2. Lógica do Dark Mode ---
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    const icon = themeBtn.querySelector('i');

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');

        // Alterna o ícone entre lua e sol
        if (body.classList.contains('dark-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // --- 3. Validação do Formulário de Contato ---
    const contactForm = document.getElementById('form-contato');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real do form

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação simples de campos vazios
        if (!nome || !email || !mensagem) {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        // Validação de formato de e-mail usando Expressão Regular (Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um e-mail válido!');
            return;
        }

        // Simulação de envio com sucesso
        exibirSucesso();
    });

    // Função para limpar campos e avisar o usuário
    function exibirSucesso() {
        // Alerta simples conforme solicitado (poderia ser um modal)
        alert('Mensagem enviada com sucesso! Obrigado pelo contato, Pedro entrará em contato em breve.');

        // Limpar o formulário
        contactForm.reset();
    }
});