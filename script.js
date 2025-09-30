document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    const mainNav = document.querySelector('.main-nav');
    const burgerMenu = document.getElementById('burger-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    // 1. Управление Бургер-меню
    if (burgerMenu && mainNav) {
        burgerMenu.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            burgerMenu.classList.toggle('active');
        });
    }

    // Получаем высоту шапки (для расчета скролла)
    const getNavHeight = () => header.offsetHeight;
    
    // 2. Плавная прокрутка
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Игнорируем внешние ссылки (если они появятся)
            const href = link.getAttribute('href');
            if (!href.startsWith('#')) return;
            
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Корректируем скролл с учетом sticky header
                const navHeight = getNavHeight();
                window.scrollTo({
                    top: targetSection.offsetTop - navHeight + 1,
                    behavior: 'smooth'
                });
            }
            
            // Закрываем меню навигации после клика на мобильных
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                burgerMenu.classList.remove('active');
            }
        });
    });

    // 3. Анимация при скролле (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Обработка формы контактов
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            formStatus.textContent = 'Сообщение успешно отправлено! Спасибо за ваш интерес.';
            formStatus.style.color = 'green';
            formStatus.style.display = 'block'; // Показываем сообщение
            
            // Сброс формы и скрытие статуса через задержку
            setTimeout(() => {
                contactForm.reset();
                formStatus.style.display = 'none';
                formStatus.textContent = '';
            }, 4000);
        });
    }
});