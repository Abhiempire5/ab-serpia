
const questions = [

{
    name: "Indian Cobra",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_cobra.jpg",
    question: "Identify the snake shown in this photograph.",
    options: ["Indian Cobra", "Indian Python", "Rat Snake", "Sand Boa"],
    answer: "Indian Cobra"
},

{
    name: "Indian Python",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Rock_Python.jpg",
    question: "Which snake is a non-venomous constrictor?",
    options: ["Common Krait", "Indian Python", "Russell's Viper", "Spectacled Cobra"],
    answer: "Indian Python"
},

{
    name: "Common Krait",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Common_krait.jpg",
    question: "Which snake is known for its glossy dark body and narrow pale bands?",
    options: ["Rat Snake", "Common Krait", "Sand Boa", "Indian Python"],
    answer: "Common Krait"
},

{
    name: "Russell's Viper",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Russell%27s_viper.jpg",
    question: "Which snake has prominent oval chain-like markings?",
    options: ["Indian Python", "Rat Snake", "Russell's Viper", "Sand Boa"],
    answer: "Russell's Viper"
},

{
    name: "Indian Rat Snake",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Common_India_Rat_Snake.jpg",
    question: "Which Indian snake is non-venomous and commonly seen near farms?",
    options: ["Common Krait", "Indian Cobra", "Rat Snake", "Saw-scaled Viper"],
    answer: "Rat Snake"
},

{
    name: "Saw-scaled Viper",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Echis_carinatus_sal.jpg",
    question: "Which venomous snake is known for its rasping warning sound?",
    options: ["Indian Python", "Saw-scaled Viper", "Rat Snake", "Sand Boa"],
    answer: "Saw-scaled Viper"
},

{
    name: "Indian Cobra",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/An_Indian_Cobra.jpg",
    question: "The spectacled pattern is commonly seen on the hood of which snake?",
    options: ["Indian Cobra", "Common Krait", "Indian Python", "Rat Snake"],
    answer: "Indian Cobra"
},

{
    name: "Common Sand Boa",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Common_Sand_Boa_(Eryx_conicus)_Close_Up.jpg",
    question: "Which snake has a short, stout body and a blunt tail?",
    options: ["Rat Snake", "Sand Boa", "Common Krait", "Indian Cobra"],
    answer: "Sand Boa"
},

{
    name: "King Cobra",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/King_Cobra,_Bannerghatta_Zoo,_Bengaluru.jpg",
    question: "Which snake is the world's longest venomous snake?",
    options: ["Russell's Viper", "Indian Python", "King Cobra", "Common Krait"],
    answer: "King Cobra"
},

{
    name: "Snake Safety",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_cobra.jpg",
    question: "What should you do if you see a wild snake?",
    options: ["Try to catch it", "Keep a safe distance", "Touch it gently", "Chase it away"],
    answer: "Keep a safe distance"
}

];

let currentQuestion = 0;
let score = 0;
let answered = false;

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const nextBtn = document.getElementById("nextBtn");

function startQuiz() {

    currentQuestion = 0;
    score = 0;

    homeScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;

    showQuestion();
}

function showQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    document.getElementById("snakeName").textContent =
    "MYSTERY SNAKE";

    document.getElementById("snakeImage").src = q.image;

    document.getElementById("snakeImage").alt = q.name;

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1}/10`;

    document.getElementById("progressPercent").textContent =
        `${Math.round((currentQuestion + 1) / questions.length * 100)}%`;

    document.getElementById("progress").style.width =
        `${(currentQuestion + 1) / questions.length * 100}%`;

    document.getElementById("score").textContent =
        `SCORE: ${score}`;

    document.getElementById("feedback").textContent = "";

    nextBtn.hidden = true;

    const optionsBox = document.getElementById("options");

    optionsBox.innerHTML = "";

    q.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-btn";

        button.addEventListener("click", function() {
            checkAnswer(option, button);
        });

        optionsBox.appendChild(button);

    });

}

function checkAnswer(selected, selectedButton) {

    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;

    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(function(button) {

        button.disabled = true;

        if (button.textContent === correct) {
            button.classList.add("correct");
        }

    });

    if (selected === correct) {

        score += 10;

        document.getElementById("feedback").textContent =
            "✓ CORRECT! +10 POINTS";

        document.getElementById("feedback").style.color =
            "#B7E36A";

    } else {

        score -= 5;

        selectedButton.classList.add("wrong");

        document.getElementById("feedback").textContent =
            "✕ WRONG! -5 POINTS";

        document.getElementById("feedback").style.color =
            "#FF8888";

    }

    document.getElementById("score").textContent =
        `SCORE: ${score}`;

    nextBtn.hidden = false;

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}

function showResult() {

    quizScreen.hidden = true;
    resultScreen.hidden = false;

    document.getElementById("finalScore").textContent =
        `${score}/100`;

    let message = "";

    if (score >= 80) {
        message = "Excellent! You are a Snake Knowledge Expert!";
    } else if (score >= 50) {
        message = "Good job! Keep learning about Indian snakes.";
    } else {
        message = "Keep practising. Every quiz makes you smarter!";
    }

    document.getElementById("resultMessage").textContent =
        message;

}

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", startQuiz);
