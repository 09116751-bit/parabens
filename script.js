document.addEventListener('DOMContentLoaded', () => {
    // Carrossel de Imagens
    const carouselSlide = document.querySelector('.carousel-slide');
    const carouselImages = document.querySelectorAll('.carousel-slide img');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');

    let counter = 0;
    const size = carouselImages[0].clientWidth; // Largura de uma imagem

    // Define a posição inicial para mostrar a primeira imagem
    carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';

    // Botão Próximo
    nextBtn.addEventListener('click', () => {
        if (counter >= carouselImages.length - 1) { // Verifica se chegou ao final
            counter = 0; // Volta para o início
            carouselSlide.style.transition = "none"; // Desativa a transição para um "salto"
            carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
            // Força um reflow para garantir que a transição "none" seja aplicada antes de reativá-la
            void carouselSlide.offsetWidth; 
        } else {
            counter++;
        }
        carouselSlide.style.transition = "transform 0.5s ease-in-out"; // Reativa a transição
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    });

    // Botão Anterior
    prevBtn.addEventListener('click', () => {
        if (counter <= 0) { // Verifica se chegou ao início
            counter = carouselImages.length - 1; // Volta para o final
            carouselSlide.style.transition = "none";
            carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
            void carouselSlide.offsetWidth;
        } else {
            counter--;
        }
        carouselSlide.style.transition = "transform 0.5s ease-in-out";
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    });

    // Atualiza o tamanho ao redimensionar a janela
    window.addEventListener('resize', () => {
        const newSize = carouselImages[0].clientWidth;
        carouselSlide.style.transition = "none"; // Evita transição suave durante o redimensionamento
        carouselSlide.style.transform = 'translateX(' + (-newSize * counter) + 'px)';
    });


    // Animação de Fade-in ao scroll
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.2, // Quando 20% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px" // Começa a aparecer um pouco antes de chegar ao fim da viewport
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target); // Para de observar depois que aparece
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Navegação ativa
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Ajuste para quando a seção deve ser considerada "ativa"
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Função para rolar para a seção correta ao clicar nos links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Impede o comportamento padrão de link
            const targetId = this.getAttribute('href').substring(1); // Pega o ID sem o '#'
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('header').offsetHeight, // Ajusta para o header fixo
                    behavior: 'smooth'
                });
            }
        });
    });
});