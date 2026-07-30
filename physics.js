// ==============================
// ACADEX PHYSICS JAVASCRIPT
// ==============================

// Welcome Message
window.addEventListener("load", () => {
    console.log("Welcome to ACADEX Physics!");
});

// ==============================
// Search Function
// ==============================

const searchInput = document.querySelector(".search-box input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

// ==============================
// Card Animation
// ==============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.8s";

    observer.observe(card);

});

// ==============================
// Physics Quotes
// ==============================

const quotes = [

"Physics is the poetry of nature.",

"Every great engineer first mastered Physics.",

"Knowledge is power, but Physics explains power.",

"Science is organised knowledge.",

"Learn Physics. Change the world.",

"Always Be Vigilant. — Debug Vigilant"

];

const randomQuote = quotes[Math.floor(Math.random()*quotes.length)];

const progress = document.querySelector(".progress");

if(progress){

const quote = document.createElement("p");

quote.style.marginTop="20px";
quote.style.color="#1565c0";
quote.style.fontStyle="italic";

quote.innerHTML="💡 "+randomQuote;

progress.appendChild(quote);

}

// ==============================
// Button Animation
// ==============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",()=>{

btn.style.transform="scale(.95)";

setTimeout(()=>{

btn.style.transform="scale(1)";

},150);

});

});

// ==============================
// Study Counter
// ==============================

let count = localStorage.getItem("physicsCount") || 0;

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",()=>{

count++;

localStorage.setItem("physicsCount",count);

});

});

// ==============================
// Progress Bar
// ==============================

if(progress){

const bar=document.createElement("div");

bar.style.width="100%";
bar.style.height="12px";
bar.style.background="#ddd";
bar.style.borderRadius="20px";
bar.style.marginTop="20px";

const fill=document.createElement("div");

fill.style.height="100%";
fill.style.width=Math.min(count*7,100)+"%";
fill.style.background="#1565c0";
fill.style.borderRadius="20px";
fill.style.transition="1s";

bar.appendChild(fill);

progress.appendChild(bar);

const text=document.createElement("p");

text.innerHTML="Topics Studied: <strong>"+count+"</strong>";

progress.appendChild(text);

}

// ==============================
// Current Year
// ==============================

const footer = document.querySelector("footer");

if (footer) {

    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} ACADEX | Physics Learning Centre`;

}

// ==============================
// End of Script
// ==============================