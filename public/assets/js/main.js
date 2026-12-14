// FarmWorkers.eu - Shared JavaScript
// ==========================================

(function() {
    'use strict';

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                target.focus({ preventScroll: true });
            }
        });
    });

    // Active nav highlighting
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav a').forEach(link => {
        if (link.getAttribute('href') === currentPath ||
            (currentPath === '/' && link.getAttribute('href') === '/')) {
            link.setAttribute('aria-current', 'page');
        }
    });

    // Form handling with honeypot + validation
    function initForms() {
        document.querySelectorAll('form[data-api]').forEach(form => {
            form.addEventListener('submit', async function(e) {
                e.preventDefault();

                // Honeypot check
                const honeypot = form.querySelector('input[name="_honey"]');
                if (honeypot && honeypot.value) {
                    // Bot detected - fake success
                    showMessage(form, 'success', 'Înregistrare trimisă cu succes! Vă vom contacta în curând.');
                    form.reset();
                    return;
                }

                // Basic validation
                const required = form.querySelectorAll('[required]');
                let valid = true;
                required.forEach(field => {
                    if (!field.value.trim()) {
                        valid = false;
                        field.style.borderColor = '#C62828';
                    } else {
                        field.style.borderColor = '';
                    }
                });

                if (!valid) {
                    showMessage(form, 'error', 'Vă rugăm să completați toate câmpurile obligatorii.');
                    return;
                }

                // Email validation
                const emailFields = form.querySelectorAll('input[type="email"]');
                emailFields.forEach(field => {
                    if (field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
                        valid = false;
                        field.style.borderColor = '#C62828';
                    }
                });

                if (!valid) {
                    showMessage(form, 'error', 'Vă rugăm să introduceți o adresă de email validă.');
                    return;
                }

                // Phone validation (Romanian)
                const phoneFields = form.querySelectorAll('input[type="tel"]');
                phoneFields.forEach(field => {
                    if (field.value && !/^(\+40|0)[2-9]\d{8}$/.test(field.value.replace(/\s/g, ''))) {
                        valid = false;
                        field.style.borderColor = '#C62828';
                    }
                });

                if (!valid) {
                    showMessage(form, 'error', 'Vă rugăm să introduceți un număr de telefon românesc valid.');
                    return;
                }

                // Submit
                const submitBtn = form.querySelector('[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = 'Se trimite...';

                try {
                    const formData = new FormData(form);
                    const data = Object.fromEntries(formData.entries());
                    delete data._honey;

                    const apiEndpoint = form.dataset.api;
                    const response = await fetch(apiEndpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data)
                    });

                    if (response.ok) {
                        showMessage(form, 'success', 'Înregistrare trimisă cu succes! Vă vom contacta în curând.');
                        form.reset();
                    } else {
                        const err = await response.json().catch(() => ({}));
                        showMessage(form, 'error', err.message || 'A apărut o eroare. Vă rugăm să încercați din nou.');
                    }
                } catch (err) {
                    console.error('Form submit error:', err);
                    showMessage(form, 'error', 'Eroare de rețea. Verificați conexiunea și încercați din nou.');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            });

            // Clear error styling on input
            form.querySelectorAll('input, select, textarea').forEach(field => {
                field.addEventListener('input', () => {
                    field.style.borderColor = '';
                });
            });
        });
    }

    function showMessage(form, type, text) {
        let msg = form.querySelector('.form-message');
        if (!msg) {
            msg = document.createElement('div');
            msg.className = 'form-message';
            form.prepend(msg);
        }
        msg.className = 'form-message ' + type;
        msg.textContent = text;
        msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initForms);
    } else {
        initForms();
    }

    // Intersection Observer for animations (optional)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.card, .timeline-item, .section-header').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Add animate-in class styles dynamically
        const style = document.createElement('style');
        style.textContent = '.animate-in { opacity: 1 !important; transform: translateY(0) !important; }';
        document.head.appendChild(style);
    }

    // Current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

})();