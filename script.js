// --- LÓGICA DE NAVEGAÇÃO E ANIMAÇÃO ---

// 1. ANIMAÇÃO DE CARREGAMENTO (PRELOADER)
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = 0;
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});


// 2. ACORDEÃO (SEÇÕES EXPANSÍVEIS)
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const contentId = button.dataset.target;
        const content = document.getElementById(contentId);
        const isActive = content.style.maxHeight;

        // Fecha todos os outros
        document.querySelectorAll('.accordion-content').forEach(c => {
            c.style.maxHeight = null;
            c.parentElement.classList.remove('active');
        });

        // Abre ou fecha o clicado
        if (!isActive) {
            content.style.maxHeight = content.scrollHeight + "px";
            button.parentElement.classList.add('active');
        } else {
            content.style.maxHeight = null;
            button.parentElement.classList.remove('active');
        }
    });
});


// 3. MODAL (SIMULAÇÃO DE OUTRO SITE/ABERTURA SECRETA)
const modal = document.getElementById('secret-modal');
const openBtn = document.getElementById('open-modal-btn');
const closeBtn = document.querySelector('.close-btn');

openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    setTimeout(() => modal.style.display = 'none', 500);
});

// Fecha ao clicar fora do modal
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('open');
        setTimeout(() => modal.style.display = 'none', 500);
    }
});


// 4. ROLLAGEM SUAVE (Para navegação interna)
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Atualiza a classe 'active'
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        this.classList.add('active');

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// 5. EFEITO DE PARTÍCULAS (MANTIDO DO CÓDIGO ANTERIOR)
document.querySelectorAll('.heart').forEach(heart => {
    heart.addEventListener('click', () => {
        // Gera 10 partículas de coração
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('span');
            particle.classList.add('love-particle');
            particle.innerHTML = '&#10084;&#65039;'; 
            
            const rect = heart.getBoundingClientRect();
            particle.style.left = `${rect.left + rect.width / 2}px`;
            particle.style.top = `${rect.top + rect.height / 2}px`;

            document.body.appendChild(particle);

            const x = (Math.random() - 0.5) * 300;
            const y = (Math.random() - 1) * 300;

            const size = Math.random() * 20 + 10;
            const duration = Math.random() * 1.5 + 1.5;

            particle.style.fontSize = `${size}px`;
            particle.style.transition = `transform ${duration}s ease-out, opacity ${duration * 0.5}s ${duration * 0.5}s`;
            
            setTimeout(() => {
                particle.style.transform = `translate(${x}px, ${y}px) scale(0.5) rotate(${Math.random() * 720}deg)`;
                particle.style.opacity = 0;
            }, 10);

            setTimeout(() => {
                particle.remove();
            }, duration * 1000 + 100);
        }
    });
});

// 6. EFEITO DE TEXTO EM CASCATA (MANTIDO DO CÓDIGO ANTERIOR)
document.addEventListener('DOMContentLoaded', () => {
    const paragraphs = document.querySelectorAll('.hero p');
    paragraphs.forEach((p, index) => {
        p.style.opacity = 0;
        p.style.animation = `fadeInText 1.5s ease forwards ${index * 0.5 + 1.5}s`;
    });
});