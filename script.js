// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('toggle');
});

// Close Mobile Menu on Link Click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        // Only close if it's not a dropdown toggle (if we implement click toggle later)
        // For now, close on any link click
        navLinks.classList.remove('open');
        hamburger.classList.remove('toggle');
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.scroll-reveal');

function checkScroll() {
    const triggerBottom = window.innerHeight * 0.8;
    
    revealElements.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        
        if(boxTop < triggerBottom) {
            box.classList.add('active');
        } else {
            // box.classList.remove('active'); // Optional: remove to animate out
        }
    });
}

window.addEventListener('scroll', checkScroll);

// Initial check
checkScroll();

// Header Background Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.padding = '20px 0';
    }
});
