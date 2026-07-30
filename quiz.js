/*=========================================
        ACADEX IQ200 QUIZ ENGINE
==========================================*/

// ============================
// HTML ELEMENTS
// ============================

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");

const studentName = document.getElementById("studentName");
const studentClass = document.getElementById("studentClass");

const questionAmount = document.getElementById("questionAmount");

const question = document.getElementById("question");

const options = document.querySelectorAll(".option");

const nextBtn = document.getElementById("nextBtn");
const previousBtn = document.getElementById("previousBtn");
const skipBtn = document.getElementById("skipBtn");
const flagBtn = document.getElementById("flagBtn");

const questionNumber = document.getElementById("questionNumber");

const progressBar = document.getElementById("progressBar");

const timer = document.getElementById("timer");

const scoreDisplay = document.getElementById("score");

const subjectBadge = document.getElementById("subjectBadge");
const difficultyBadge = document.getElementById("difficultyBadge");

// ============================
// VARIABLES
// ============================

let quizQuestions = [];
let currentQuestion = 0;

let score = 0;
let wrong = 0;
let skipped = 0;

let selectedAnswer = null;

let flaggedQuestions = [];
let userAnswers = [];

let timeLeft = 1800; // 30 minutes
let timerInterval;

// ============================
// SHUFFLE QUESTIONS
// ============================

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=[array[j],array[i]];

    }

    return array;

}

// ============================
// START QUIZ
// ============================

startBtn.addEventListener("click",startQuiz);

function startQuiz(){

    if(studentName.value.trim()===""){

        alert("Please enter your name.");

        return;

    }

    startScreen.style.display="none";
    quizScreen.style.display="block";

    quizQuestions=[...questions];

    shuffle(quizQuestions);

    quizQuestions=quizQuestions.slice(
        0,
        Number(questionAmount.value)
    );

    currentQuestion=0;
    score=0;
    wrong=0;
    skipped=0;

    selectedAnswer=null;

    flaggedQuestions=[];
    userAnswers=[];

    timeLeft=1800;

    scoreDisplay.innerHTML=0;

    startTimer();

    loadQuestion();

}

// ============================
// LOAD QUESTION
// ============================

function loadQuestion(){

    const q=quizQuestions[currentQuestion];

    question.innerHTML=q.question;

    subjectBadge.innerHTML=q.subject;

    difficultyBadge.innerHTML=q.difficulty;

    questionNumber.innerHTML=
    `Question ${currentQuestion+1} of ${quizQuestions.length}`;

    options.forEach((btn,index)=>{

        btn.innerHTML=q.options[index];

        btn.classList.remove(
            "selected",
            "correct",
            "wrong"
        );

    });

    if(userAnswers[currentQuestion]!=null){

        options[userAnswers[currentQuestion]]
        .classList.add("selected");

        selectedAnswer=userAnswers[currentQuestion];

    }else{

        selectedAnswer=null;

    }

    updateProgress();

}

// ============================
// OPTION CLICK
// ============================

options.forEach((button,index)=>{

    button.addEventListener("click",()=>{

        options.forEach(btn=>{

            btn.classList.remove("selected");

        });

        button.classList.add("selected");

        selectedAnswer=index;

    });

});

// ============================
// PROGRESS BAR
// ============================

function updateProgress(){

    let progress=
    ((currentQuestion+1)/quizQuestions.length)*100;

    progressBar.style.width=
    progress+"%";

}

// ============================
// TIMER
// ============================

function startTimer(){

    clearInterval(timerInterval);

    timerInterval=setInterval(()=>{

        let minutes=Math.floor(timeLeft/60);

        let seconds=timeLeft%60;

        timer.innerHTML=
        `${minutes}:${seconds<10?"0":""}${seconds}`;

        timeLeft--;

        if(timeLeft<0){

            clearInterval(timerInterval);

            finishQuiz();

        }

    },1000);

}
// ============================
// NEXT BUTTON
// ============================

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {

    if (selectedAnswer === null) {
        alert("Please select an answer.");
        return;
    }

    userAnswers[currentQuestion] = selectedAnswer;

    const correctAnswer = quizQuestions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
    } else {
        wrong++;
    }

    scoreDisplay.innerHTML = score;

    if (currentQuestion < quizQuestions.length - 1) {

        currentQuestion++;
        loadQuestion();

    } else {

        finishQuiz();

    }

}

// ============================
// PREVIOUS BUTTON
// ============================

previousBtn.addEventListener("click", previousQuestion);

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

}

// ============================
// SKIP BUTTON
// ============================

skipBtn.addEventListener("click", skipQuestion);

function skipQuestion() {

    skipped++;

    userAnswers[currentQuestion] = null;

    if (currentQuestion < quizQuestions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } else {

        finishQuiz();

    }

}

// ============================
// FLAG QUESTION
// ============================

flagBtn.addEventListener("click", flagQuestion);

function flagQuestion() {

    if (!flaggedQuestions.includes(currentQuestion)) {

        flaggedQuestions.push(currentQuestion);

        alert("Question flagged for review.");

    } else {

        alert("This question is already flagged.");

    }

}

// ============================
// AUTO SAVE ANSWER
// ============================

function saveCurrentAnswer() {

    if (selectedAnswer !== null) {

        userAnswers[currentQuestion] = selectedAnswer;

    }

}

// ============================
// GO TO SPECIFIC QUESTION
// ============================

function goToQuestion(index) {

    if (index >= 0 && index < quizQuestions.length) {

        currentQuestion = index;

        loadQuestion();

    }

}

// ============================
// CLEAR CURRENT SELECTION
// ============================

function clearSelection() {

    options.forEach(option => {

        option.classList.remove("selected");

    });

    selectedAnswer = null;

}
// ============================
// FINISH QUIZ
// ============================

function finishQuiz() {

    clearInterval(timerInterval);

    // Reset calculations
    score = 0;
    wrong = 0;

    // Calculate score from saved answers
    quizQuestions.forEach((q, index) => {

        if (userAnswers[index] === q.answer) {

            score++;

        } else {

            wrong++;

        }

    });

    let percentage = Math.round(
        (score / quizQuestions.length) * 100
    );

    // Grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // IQ200 Rank
    let rank;

    if (percentage >= 95) {

        rank = "👑 Professor";

    } else if (percentage >= 85) {

        rank = "🏆 Elite";

    } else if (percentage >= 70) {

        rank = "🎓 Scholar";

    } else {

        rank = "🧭 Explorer";

    }

    quizScreen.style.display = "none";
    resultScreen.style.display = "block";

    document.getElementById("finalName").textContent =
        studentName.value;

    document.getElementById("finalScore").textContent =
        score;

    document.getElementById("totalQuestions").textContent =
        quizQuestions.length;

    document.getElementById("wrongAnswers").textContent =
        wrong;

    document.getElementById("skippedAnswers").textContent =
        skipped;

    document.getElementById("flagged").textContent =
        flaggedQuestions.length;

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("grade").textContent =
        grade;

    document.getElementById("rank").textContent =
        rank;

}

// ============================
// RESTART QUIZ
// ============================

document.getElementById("restartBtn")
.addEventListener("click", () => {

    resultScreen.style.display = "none";
    startScreen.style.display = "block";

    studentName.value = "";
    studentClass.value = "";

    currentQuestion = 0;
    score = 0;
    wrong = 0;
    skipped = 0;

    userAnswers = [];
    flaggedQuestions = [];

    timeLeft = 1800;

});

// ============================
// REVIEW ANSWERS
// ============================

const reviewBtn = document.getElementById("reviewBtn");

if (reviewBtn) {

    reviewBtn.addEventListener("click", reviewAnswers);

}

function reviewAnswers() {

    let reviewHTML = "";

    quizQuestions.forEach((q, index) => {

        let user =
            userAnswers[index] == null
            ? "No Answer"
            : q.options[userAnswers[index]];

        let correct =
            q.options[q.answer];

        reviewHTML += `

        <div class="review-card">

            <h3>Question ${index + 1}</h3>

            <p><strong>${q.question}</strong></p>

            <p>Your Answer:
            ${user}</p>

            <p>Correct Answer:
            ${correct}</p>

            <hr>

        </div>

        `;

    });

    document.getElementById("reviewContainer").innerHTML =
        reviewHTML;

}

// ============================
// SUBJECT PERFORMANCE
// ============================

function calculateSubjectPerformance() {

    let performance = {};

    quizQuestions.forEach((q, index) => {

        if (!performance[q.subject]) {

            performance[q.subject] = {
                total: 0,
                correct: 0
            };

        }

        performance[q.subject].total++;

        if (userAnswers[index] === q.answer) {

            performance[q.subject].correct++;

        }

    });

    console.table(performance);

}

// ============================
// DIFFICULTY PERFORMANCE
// ============================

function calculateDifficultyPerformance() {

    let stats = {};

    quizQuestions.forEach((q, index) => {

        if (!stats[q.difficulty]) {

            stats[q.difficulty] = {

                total: 0,
                correct: 0

            };

        }

        stats[q.difficulty].total++;

        if (userAnswers[index] === q.answer) {

            stats[q.difficulty].correct++;

        }

    });

    console.table(stats);

}

// ============================
// ACCURACY
// ============================

function getAccuracy() {

    return Math.round(

        (score / quizQuestions.length) * 100

    );

}

// ============================
// XP SYSTEM
// ============================

function calculateXP() {

    return score * 10;

}

// ============================
// BADGES
// ============================

function getBadge() {

    let accuracy = getAccuracy();

    if (accuracy >= 95)

        return "👑 Professor";

    if (accuracy >= 85)

        return "🏆 Elite";

    if (accuracy >= 70)

        return "🎓 Scholar";

    return "🧭 Explorer";

}

// ============================
// PROFESSOR MODE
// ============================

function professorMode() {

    calculateSubjectPerformance();

    calculateDifficultyPerformance();

    console.log("Accuracy:", getAccuracy() + "%");

    console.log("XP:", calculateXP());

    console.log("Badge:", getBadge());

}

// ============================
// SHOW ANALYTICS
// ============================

window.addEventListener("load", () => {

    if (resultScreen) {

        professorMode();

    }

});