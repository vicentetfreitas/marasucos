// Initialize Carousel with auto-play
document.addEventListener('DOMContentLoaded', function() {
    const carouselElement = document.querySelector('#carouselHero');
    
    if (carouselElement) {
        // Initialize carousel with Bootstrap
        const carousel = new bootstrap.Carousel(carouselElement, {
            interval: 5000,
            wrap: true,
            keyboard: true,
            touch: true
        });

        // Auto-start cycling
        carousel.cycle();

        // Pause on hover
        carouselElement.addEventListener('mouseenter', () => {
            carousel.pause();
        });
        
        carouselElement.addEventListener('mouseleave', () => {
            carousel.cycle();
        });
        
        // Re-trigger animations on slide change
        carouselElement.addEventListener('slide.bs.carousel', (e) => {
            const nextSlide = e.relatedTarget;
            const heroContent = nextSlide.querySelector('.hero-content');
            const badge = nextSlide.querySelector('.hero-badge');
            const buttons = nextSlide.querySelectorAll('.btn');
            
            // Reset animations
            if (heroContent) {
                heroContent.style.animation = 'none';
                void heroContent.offsetWidth; // Trigger reflow
                heroContent.style.animation = 'fadeInUp 1s ease-out 0.2s forwards';
            }
            
            if (badge) {
                badge.style.animation = 'none';
                void badge.offsetWidth; // Trigger reflow
                badge.style.animation = 'bounceIn 1.5s ease-out 0.4s forwards';
            }
            
            buttons.forEach((btn, index) => {
                btn.style.animation = 'none';
                void btn.offsetWidth; // Trigger reflow
                btn.style.animation = `fadeInUp 1s ease-out ${0.6 + (index * 0.1)}s forwards`;
            });
        });

        // Trigger initial animations for first slide
        const firstSlide = carouselElement.querySelector('.carousel-item.active');
        if (firstSlide) {
            const badge = firstSlide.querySelector('.hero-badge');
            const buttons = firstSlide.querySelectorAll('.btn');
            
            if (badge) {
                badge.style.animation = 'bounceIn 1.5s ease-out 0.4s forwards';
            }
            
            buttons.forEach((btn, index) => {
                btn.style.animation = `fadeInUp 1s ease-out ${0.6 + (index * 0.1)}s forwards`;
            });
        }
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// WhatsApp button click handler for product cards
document.querySelectorAll('.produto-card .btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const productName = this.closest('.produto-card').querySelector('.card-title').textContent;
        const message = `Olá! Gostaria de fazer um pedido de: ${productName}`;
        const whatsappUrl = `https://wa.me/5585921047580?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card, .produto-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

console.log('🍹 Mara Sucos - Website carregado com sucesso!');
console.log('✨ Carrossel com 3 slides rotacionando automaticamente a cada 5 segundos!');

