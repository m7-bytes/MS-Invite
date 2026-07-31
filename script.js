// ===============================
// M&S Wedding Website
// script.js
// ===============================

// Loader

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 2300);

});


// Smooth reveal animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});


document.querySelectorAll(".event-card,.hero-content,.rsvp,footer")
.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});


// Floating Scroll Text

const scrollText = document.querySelector(".scroll");

window.addEventListener("scroll", () => {

    let y = window.scrollY;

    scrollText.style.opacity = 1 - y / 400;

});


// Button Hover Glow

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow =
        "0 0 25px rgba(212,175,55,.45)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});


// Event Card Hover

document.querySelectorAll(".event-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(212,175,55,.12),
        rgba(255,255,255,.02) 60%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
        "rgba(255,255,255,.02)";

    });

});


// RSVP

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
`Thank you!

Your RSVP has been received.

Maaz & Simra look forward to celebrating with you.`
    );

});


// Smooth fade while scrolling

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.opacity = 1 - offset / 900;

});


// Console Signature

console.log(`
--------------------------------------

M&S Wedding Website

Designed with ❤

--------------------------------------
`);
