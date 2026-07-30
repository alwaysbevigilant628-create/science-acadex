// =============================
// ACADEX JavaScript
// =============================

// -------- DARK MODE --------
const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkBtn.innerHTML = "☀️";
        } else {
            darkBtn.innerHTML = "🌙";
        }

    });
}

// -------- SEARCH --------
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = searchInput.value.toLowerCase();

        cards.forEach(function(card){

            let title = card.querySelector("h3").textContent.toLowerCase();

            if(title.includes(value)){
                card.style.display = "block";
            }else{
                card.style.display = "none";
            }

        });

    });

}

// -------- GET STARTED BUTTON --------
const startBtn = document.querySelector(".cta button");

if(startBtn){

    startBtn.addEventListener("click", function(){

        document.querySelector(".subjects").scrollIntoView({
            behavior:"smooth"
        });

    });

}

// -------- GREETING --------
const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

    let hour = new Date().getHours();

    let greeting;

    if(hour < 12){
        greeting = "Good Morning ☀️";
    }
    else if(hour < 17){
        greeting = "Good Afternoon 🌤";
    }
    else{
        greeting = "Good Evening 🌙";
    }
    else if(hour > 22)
      {
      greeting ="Good night";
    }

    heroTitle.innerHTML =
        greeting +
        "<br>Welcome to <span>ACADEX</span>";

}