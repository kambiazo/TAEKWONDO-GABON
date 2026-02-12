// Code pour afficher les sections au scroll
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;
    sections.forEach(function (section) {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < windowHeight - 100) {
            section.classList.add('visible');
        }
    });
});

// Menu mobile toggle
document.querySelector('.menu-toggle').addEventListener('click', function () {
    const navMenu = document.querySelector('.main-header nav ul');
    navMenu.classList.toggle('show');
});
