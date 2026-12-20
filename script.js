

// PERSONAL PORTFOLIO - RITHIKA

// 1. Reveal animation while scrolling
const revealElements = document.querySelectorAll(
    '.section, .project-card, .skill-card'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});


// 2. Navigation active link
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((item) => {
            item.classList.remove('active');
        });

        link.classList.add('active');
    });
});


// 3. Welcome message in console
console.log("Welcome to Rithika's Personal Portfolio!");
console.log("Creative Mind | Future Developer");


// 4. Current year in footer
const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Rithika. Designed with creativity.`;
}
