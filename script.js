// script.js

// Smooth Scrolling for Navigation Links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({

            behavior: 'smooth'

        });

    });

});

// Optional: Highlight active nav link on scroll

window.addEventListener('scroll', () => {

    const sections = document.querySelectorAll('main section');

    const navLinks = document.querySelectorAll('.nav-links li a');

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.clientHeight;

        // Adjust this offset as needed, e.g., if your fixed header is tall

        if (pageYOffset >= sectionTop - sectionHeight / 3) {

            current = section.getAttribute('id');

        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href').includes(current)) {

            link.classList.add('active');

        }

    });

});

// You'll likely want to add some CSS for the active class, e.g.:

// .nav-links a.active {

//     color: #00bcd4; /* Or another highlight color */

//     border-bottom: 2px solid #00bcd4;

// }