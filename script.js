
// =========================================
// CAFÉ VERONA — JAVASCRIPT
// =========================================

document.addEventListener('DOMContentLoaded', () => {

    // МОБИЛЬНОЕ МЕНЮ

    const menuToggle = document.getElementById('menuToggle');
    const navigation = document.getElementById('navigation');
    const navLinks = navigation.querySelectorAll('a');

    function closeMenu() {
        navigation.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Открыть меню');
    }

    menuToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('active');

        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Закрыть меню' : 'Открыть меню'
        );
    });

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', event => {
        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // ИЗМЕНЕНИЕ ШАПКИ ПРИ ПРОКРУТКЕ

    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 25px rgba(0,0,0,.25)';
        } else {
            header.style.boxShadow = 'none';
        }
    }, { passive: true });

    // ДЕМОНСТРАЦИОННАЯ ФОРМА

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById('name').value.trim();

        if (!name) {
            formStatus.textContent = 'Пожалуйста, укажите ваше имя.';
            return;
        }

        formStatus.textContent =
            `Спасибо, ${name}! Это демонстрационная форма. ` +
            'Сообщение не отправлено на сервер.';

        contactForm.reset();
    });

    // ПЛАВНАЯ ПРОКРУТКА

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                history.replaceState(null, '', targetId);
            }
        });
    });

});
