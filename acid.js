/* ==========================================
   ACADEX - Acids, Bases and Salts
   JavaScript
========================================== */

// ===============================
// DARK MODE
// ===============================

const darkBtn = document.getElementById("darkBtn");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (darkBtn) darkBtn.textContent = "☀ Light Mode";
}

if (darkBtn) {
    darkBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            darkBtn.textContent = "☀ Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            darkBtn.textContent = "🌙 Dark Mode";
        }

    });
}

// ===============================
// QUIZ
// ===============================

function checkQuiz() {

    let score = 0;

    const answers = {
        q1: "b",
        q2: "c",
        q3: "a"
    };

    for (let question in answers) {

        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }

    }

    const result = document.getElementById("score");

    if (!result) return;

    result.innerHTML =
        "✅ You scored <strong>" +
        score +
        " / 3</strong>";

    if (score === 3) {

        result.innerHTML +=
            "<br>🎉 Excellent! Perfect score.";

    } else if (score === 2) {

        result.innerHTML +=
            "<br>👍 Very Good! Keep revising.";

    } else if (score === 1) {

        result.innerHTML +=
            "<br>🙂 Fair attempt. Read the notes again.";

    } else {

        result.innerHTML +=
            "<br>📘 Study the notes and try again.";

    }

}

// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.padding = "14px 18px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.cursor = "pointer";
topBtn.style.fontSize = "18px";
topBtn.style.background = "#1565c0";
topBtn.style.color = "white";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 5px 12px rgba(0,0,0,.3)";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// ===============================
// FADE IN SECTIONS
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.style.opacity = "1";

entry.target.style.transform = "translateY(0)";

}

});

},

{

threshold:0.15

}

);

sections.forEach(section => {

section.style.opacity = "0";

section.style.transform = "translateY(40px)";

section.style.transition = "all .7s ease";

observer.observe(section);

});

// ===============================
// PROGRESS BAR
// ===============================

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.prepend(progress);

progress.style.position = "fixed";
progress.style.top = "0";
progress.style.left = "0";
progress.style.height = "5px";
progress.style.width = "0%";
progress.style.background = "#ff9800";
progress.style.zIndex = "2000";

window.addEventListener("scroll", function(){

const winScroll =
document.documentElement.scrollTop;

const height =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const percent =
(winScroll / height) * 100;

progress.style.width =
percent + "%";

});

// ===============================
// PAGE LOADED MESSAGE
// ===============================

window.addEventListener("load", function(){

console.log("ACADEX Chemistry Loaded Successfully.");

});