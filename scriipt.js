// ==========================================
// ACADEX JavaScript
// ==========================================

// -------- Dynamic Greeting --------

const greeting = document.getElementById("greeting");

if (greeting) {

const hour = new Date().getHours();

let message = "";

if (hour < 12) {

message = "☀️ Good Morning!";

}

else if (hour < 18) {

message = "🌤️ Good Afternoon!";

}

else {

message = "🌙 Good Evening!";

}

greeting.innerHTML = message;

}

// -------- Dark Mode --------

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {

if (localStorage.getItem("theme") === "dark") {

document.body.classList.add("dark");

darkBtn.innerHTML = "☀️";

}

darkBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {

localStorage.setItem("theme", "dark");

darkBtn.innerHTML = "☀️";

}

else {

localStorage.setItem("theme", "light");

darkBtn.innerHTML = "🌙";

}

});

}

// -------- Back To Top --------

const backToTop = document.getElementById("backToTop");

if (backToTop) {

window.addEventListener("scroll", () => {

if (window.scrollY > 300) {

backToTop.style.display = "flex";

} else {

backToTop.style.display = "none";

}

});

backToTop.addEventListener("click", () => {

window.scrollTo({

top: 0,

behavior: "smooth"

});

});

}

// -------- Scroll Animation --------

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

}, {

threshold: 0.15

});

sections.forEach((section) => {

observer.observe(section);

});

// -------- Card Hover Effect --------

const cards = document.querySelectorAll(".card,.service-card,.contact-card,.stat-card");

cards.forEach((card) => {

card.addEventListener("mouseenter", () => {

card.style.transform = "translateY(-10px)";

});

card.addEventListener("mouseleave", () => {

card.style.transform = "translateY(0)";

});

});

// -------- Typing Effect --------

const heroTitle = document.querySelector(".hero h2");

if (heroTitle) {

const text = heroTitle.textContent;

heroTitle.textContent = "";

let i = 0;

function typeWriter() {

if (i < text.length) {

heroTitle.textContent += text.charAt(i);

i++;

setTimeout(typeWriter, 70);

}

}

typeWriter();

}

// -------- Navbar Shadow --------

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

}

else {

header.style.boxShadow = "none";

}

});

// -------- Current Year --------

const year = document.getElementById("year");

if (year) {

year.textContent = new Date().getFullYear();

}

console.log("🚀 ACADEX Loaded Successfully");