
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.menu-toggle');
    const menu = document.querySelector('#primary-menu');

    if (!button || !menu) return;

    function toggleMenu(isOpen) {
        menu.hidden = !isOpen;

        button.setAttribute('aria-expanded', String(isOpen));
        button.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    }

    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';

        toggleMenu(!isOpen);
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu(false);
        });
    });

    document.addEventListener('click', event => {
        const clickedInsideMenu = menu.contains(event.target);
        const clickedButton = button.contains(event.target);

        if (!clickedInsideMenu && !clickedButton) {
            toggleMenu(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            toggleMenu(false);
            button.focus();
        }
    });
});
