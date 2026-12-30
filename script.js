document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.menu-toggle');
    const menu = document.querySelector('#primary-menu');

    if (!button || !menu) return;

    const mobile = window.matchMedia('(max-width: 700px)');
    const isExpanded = () => button.getAttribute('aria-expanded') === 'true';

    // Sync menu visibility and ARIA state
    function toggleMenu(isOpen) {
        menu.hidden = mobile.matches && !isOpen;

        button.setAttribute('aria-expanded', String(isOpen));
        button.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    }

    // Closed on load and after breakpoint changes
    toggleMenu(false);
    mobile.addEventListener('change', () => toggleMenu(false));

    button.addEventListener('click', () => {
        toggleMenu(!isExpanded());
        if (isExpanded()) menu.querySelector('a').focus();
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (!mobile.matches) return;
            toggleMenu(false);
            // Move focus to the target section
            const target = document.querySelector(link.getAttribute('href'));
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    });

    document.addEventListener('click', event => {
        if (!menu.contains(event.target) && !button.contains(event.target)) {
            toggleMenu(false);
        }
    });

    // Escape closes only an open menu
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isExpanded()) {
            toggleMenu(false);
            button.focus();
        }
    });
});

// Contact form validation and feedback
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const status = form.querySelector('.form-status');
    const fields = [...form.querySelectorAll('input, textarea')];
    const messages = {
        name: 'Enter your name.',
        email: 'Enter a valid email, like name@example.com.',
        message: 'Write a message.'
    };

    // Validate one field and show its error
    function validate(field) {
        const valid = field.validity.valid && field.value.trim() !== '';
        field.setAttribute('aria-invalid', String(!valid));
        document.getElementById(`${field.id}-error`).textContent = valid ? '' : messages[field.id];
        return valid;
    }

    // Recheck invalid fields while typing
    fields.forEach(field => field.addEventListener('input', () => {
        status.textContent = '';
        if (field.getAttribute('aria-invalid') === 'true') validate(field);
    }));

    // No backend yet: never report a false success
    form.addEventListener('submit', event => {
        event.preventDefault();
        const invalid = fields.filter(field => !validate(field));
        status.textContent = invalid.length
            ? `Please fix ${invalid.length} field(s) before sending.`
            : 'Your message was not sent: this form is not connected yet.';
        if (invalid.length) invalid[0].focus();
    });
});