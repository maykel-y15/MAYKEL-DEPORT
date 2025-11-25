// script.js
// Interactividad: menú móvil, mejoras de accesibilidad y comportamiento de enlaces.

/* ----- Menú móvil toggle ----- */
document.addEventListener('DOMContentLoaded', function () {
const menuToggle = document.getElementById('menu-toggle');
const menuList = document.getElementById('menu-list');

if (menuToggle && menuList) {
    menuToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true' || false;
    this.setAttribute('aria-expanded', !expanded);
    menuList.classList.toggle('show');
    });

    // Close menu on Escape
    document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        menuList.classList.remove('show');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
    }
    });
}

  /* ----- Smooth scroll for internal links (usabilidad) ----- */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // move focus for screen readers
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.removeAttribute('tabindex');
    }
    });
});

  /* ----- Add small active feedback to "leer más" links ----- */
document.querySelectorAll('.leer-mas').forEach(function(link){
    link.addEventListener('mouseover', function(){ this.style.opacity = 0.9; });
    link.addEventListener('mouseout', function(){ this.style.opacity = 1; });
});

});