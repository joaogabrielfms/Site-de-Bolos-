// Seleciona os elementos do DOM
const hamburger = document.querySelector('.menu-hamburger');
const navLinks = document.querySelector('.nav-links');

// Adiciona o evento de clique ao menu hamburger
hamburger.addEventListener('click', () => {
    // Alterna a classe 'active' no menu hamburger (para o 'X')
    hamburger.classList.toggle('active');
    
    // Alterna a classe 'active' nos links de navegação (para mostrar/esconder)
    navLinks.classList.toggle('active');
});

// Opcional: Fechar o menu ao clicar em um link (em celular)
document.querySelectorAll('.nav-links li').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});