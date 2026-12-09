/* =================================
   100 Sites Web Challenge 2027
   Project: 01 - Restaurant Website
   Author: Irina Delgado
   Created: January 1st, 2027
   Updated: January 1st, 2027
================================= */

/* DOM Elements */
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

/* Functions */

// Mobile navigation
function toggleMenu() {
    navigation.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// Close mobile menu
function closeMenu() {
    navigation.classList.remove('active');
    menuToggle.classList.remove('active');
}

/* Event Listeners */

// Mobile menu toggle
if (menuToggle && navigation) {
    menuToggle.addEventListener('click', toggleMenu);
}
