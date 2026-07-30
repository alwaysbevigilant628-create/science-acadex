// =====================================
// ACADEX | Core Mathematics JavaScript
// =====================================

// Welcome Message
window.addEventListener("load", () => {
    console.log("Welcome to ACADEX - Core Mathematics");
});

// ============================
// SEARCH
// ============================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const search = this.value.toLowerCase();

        document.querySelectorAll(".card").forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(search)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

}

// ============================
// CARD ANIMATION
// ============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

});

document.querySelectorAll(".card").forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});

// ============================
// STUDY COUNTER
// ============================

let count = Number(localStorage.getItem("mathStudyCount")) || 0;

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", () => {

        count++;

        localStorage.setItem("mathStudyCount", count);

        updateProgress();

    });

});

// ============================
// PROGRESS BAR
// ============================

function updateProgress() {

    let progress = document.querySelector(".progress");

    if (!progress) return;

    let oldBar = document.querySelector(".progress-bar");

    if (oldBar) oldBar.remove();

    let container = document.createElement("div");

    container.className = "progress-bar";

    container.style.width = "100%";
    container.style.height = "15px";
    container.style.background = "#ddd";
    container.style.borderRadius = "20px";
    container.style.marginTop = "20px";

    let fill = document.createElement("div");

    fill.style.height = "100%";
    fill.style.width = Math.min(count * 2, 100) + "%";
    fill.style.background = "#1565c0";
    fill.style.borderRadius = "20px";
    fill.style.transition = "1s";

    container.appendChild(fill);

    let text = document.createElement("p");

    text.innerHTML =
        "<strong>Topics Studied:</strong> " + count;

    progress.appendChild(container);
    progress.appendChild(text);

}

updateProgress();

// ============================
// DAILY MOTIVATIONAL QUOTES
// ============================

const quotes = [

"Mathematics is the language of science.",

"Practice makes mathematical perfection.",

"Every problem has a solution.",

"Success in Mathematics comes from consistency.",

"Never skip today's lesson.",

"Great mathematicians were once beginners.",

"Believe in yourself and solve one question at a time.",

"Always Be Vigilant. — Debug Vigilant"

];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

const progress = document.querySelector(".progress");

if (progress) {

    let quote = document.createElement("p");

    quote.innerHTML = "💡 <em>" + randomQuote + "</em>";

    quote.style.marginTop = "20px";
    quote.style.color = "#1565c0";

    progress.appendChild(quote);

}

// ============================
// BUTTON CLICK EFFECT
// ============================

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mousedown", () => {

        btn.style.transform = "scale(.95)";

    });

    btn.addEventListener("mouseup", () => {

        btn.style.transform = "scale(1)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});

// ============================
// FOOTER YEAR
// ============================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} ACADEX | Core Mathematics Learning Centre`;

}

// ============================
// PAGE VISITS
// ============================

let visits = Number(localStorage.getItem("mathVisits")) || 0;

visits++;

localStorage.setItem("mathVisits", visits);

console.log("Core Mathematics page visits:", visits);

// ============================
// END
// ============================