/* ============================================
   MEU SITE - JAVASCRIPT
   Efeitos, Animações e Interatividade
   ============================================ */

// ==========================================
// 1. MENU MOBILE (HAMBÚRGUER)
// ==========================================
function toggleMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    menuToggle.classList.toggle('active');
    navList.classList.toggle('active');
}

// Fechar menu ao clicar em um link (mobile)
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            const menuToggle = document.querySelector('.menu-toggle');
            const navList = document.querySelector('.nav-list');
            if (navList) navList.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
        });
    });
});


// ==========================================
// 2. HEADER SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollTopBtn = document.getElementById('scrollTop');

    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Botão scroll to top
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});


// ==========================================
// 3. PARTÍCULAS FLUTUANTES (Hero)
// ==========================================
function criarParticulas() {
    const container = document.getElementById('particles');
    if (!container) return;

    var totalParticulas = 30;

    for (var i = 0; i < totalParticulas; i++) {
        var particle = document.createElement('div');
        particle.classList.add('particle');

        // Posição horizontal aleatória
        particle.style.left = Math.random() * 100 + '%';

        // Tamanho aleatório
        var tamanho = Math.random() * 6 + 2;
        particle.style.width = tamanho + 'px';
        particle.style.height = tamanho + 'px';

        // Duração da animação aleatória (8 a 20 segundos)
        var duracao = Math.random() * 12 + 8;
        particle.style.animationDuration = duracao + 's';

        // Delay aleatório
        var delay = Math.random() * 10;
        particle.style.animationDelay = delay + 's';

        // Opacidade aleatória
        particle.style.opacity = Math.random() * 0.3 + 0.05;

        container.appendChild(particle);
    }
}

// Executar quando a página carregar
document.addEventListener('DOMContentLoaded', criarParticulas);


// ==========================================
// 4. ANIMAÇÕES AO SCROLL (Intersection Observer)
// ==========================================
function iniciarAnimacoesScroll() {
    var elementos = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        elementos.forEach(function(el) {
            observer.observe(el);
        });
    } else {
        // Fallback para navegadores antigos
        elementos.forEach(function(el) {
            el.classList.add('animated');
        });
    }
}

document.addEventListener('DOMContentLoaded', iniciarAnimacoesScroll);


// ==========================================
// 5. CONTADOR ANIMADO (Estatísticas)
// ==========================================
function animarContadores() {
    var contadores = document.querySelectorAll('.stat-number');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var elemento = entry.target;
                    var textoOriginal = elemento.textContent;
                    var numero = parseInt(textoOriginal.replace(/[^0-9]/g, ''));
                    var sufixo = textoOriginal.replace(/[0-9]/g, '');

                    if (isNaN(numero)) return;

                    var inicio = 0;
                    var duracao = 2000; // 2 segundos
                    var incremento = Math.ceil(numero / (duracao / 16));

                    var timer = setInterval(function() {
                        inicio += incremento;
                        if (inicio >= numero) {
                            inicio = numero;
                            clearInterval(timer);
                        }
                        elemento.textContent = inicio + sufixo;
                    }, 16);

                    observer.unobserve(elemento);
                }
            });
        }, {
            threshold: 0.5
        });

        contadores.forEach(function(el) {
            observer.observe(el);
        });
    }
}

document.addEventListener('DOMContentLoaded', animarContadores);


// ==========================================
// 6. FORMULÁRIO DE CONTATO
// ==========================================
function handleSubmit(event) {
    event.preventDefault();

    var form = document.getElementById('contactForm');
    var successMsg = document.getElementById('formSuccess');

    // Simular envio (substitua por lógica real quando conectar ao backend)
    var btnSubmit = form.querySelector('.btn-submit');
    btnSubmit.textContent = 'Enviando...';
    btnSubmit.disabled = true;

    setTimeout(function() {
        form.style.display = 'none';
        successMsg.classList.add('show');
    }, 1500);
}


// ==========================================
// 7. EFEITO DE DIGITAÇÃO (Título Hero - Opcional)
// ==========================================
function efeitoDigitacao(elemento, texto, velocidade) {
    var i = 0;
    elemento.textContent = '';

    function digitar() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(digitar, velocidade);
        }
    }

    digitar();
}


// ==========================================
// 8. SMOOTH SCROLL PARA LINKS INTERNOS
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    var links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            var alvo = document.querySelector(href);

            if (alvo) {
                alvo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});


// ==========================================
// 9. LAZY LOADING DE IMAGENS
// ==========================================
function iniciarLazyLoading() {
    var imagens = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        imagens.forEach(function(img) {
            observer.observe(img);
        });
    }
}

document.addEventListener('DOMContentLoaded', iniciarLazyLoading);
