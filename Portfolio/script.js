
// Select navigation elements
const navbar = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");


// Mobile Navigation Toggle
const menuBtn = document.createElement("button");

menuBtn.innerHTML = "☰";
menuBtn.classList.add("menu-btn");

document.querySelector(".navbar").insertBefore(
    menuBtn,
    navbar
);

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    menuBtn.innerHTML = navbar.classList.contains("active")
        ? "✕"
        : "☰";

});


// Close Mobile Menu After Clicking a Link
navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");
        menuBtn.innerHTML = "☰";

    });

});


// Active Navigation Link While Scrolling
window.addEventListener("scroll", function () {

    let currentSection = "";

    const sections = document.querySelectorAll("section");

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// Scroll To Top Button
const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
