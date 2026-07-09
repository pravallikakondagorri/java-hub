// --- JOKE GENERATOR DATA ---
const jokes = [
    "Why do Java developers wear glasses? Because they don't C#!",
    "A SQL query walks into a bar, walks up to two tables, and asks, 'Can I join you?'",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
    "Java and C were telling jokes. Java told a joke, and C laughed. C told a joke, and Java didn't get it.",
    "Why was the JavaScript developer sad? Because they didn't know how to 'null' their feelings."
];

// --- QUIZ DATA ---
const quizData = [
    {
        question: "Which keyword is used to create a class in Java?",
        options: ["class", "struct", "void", "new"],
        correct: 3
    },
    {
        question: "What is the starting point of a Java program?",
        options: ["start() method", "init() method", "main() method", "run() method"],
        correct: 2
    },
    {
        question: "Which of these is NOT a primitive data type in Java?",
        options: ["int", "boolean", "String", "char"],
        correct: 1
    },
    {
        question: "Which company originally developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        correct: 0
    },
    {
        question: "What is the extension of a compiled Java file?",
        options: [".java", ".exe", ".txt", ".class"],
        correct: 0
    }
];

// --- VARIABLES TO TRACK STATE ---
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// --- DOM ELEMENTS ---
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const quizContainer = document.getElementById("quiz-container");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const jokeDisplay = document.getElementById("joke-display");
const jokeBtn = document.getElementById("joke-btn");

// --- QUIZ FUNCTIONS ---

function loadQuestion() {
    // Reset selection for the new question
    selectedAnswer = null;
    nextBtn.innerText = currentQuestionIndex === quizData.length - 1 ? "Submit" : "Next";
    
    // Get the current question object
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.innerText = currentQuiz.question;

    // Clear previous buttons
    optionsContainer.innerHTML = "";

    // Create a button for each option
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.onclick = () => selectOption(index, button);
        optionsContainer.appendChild(button);
    });
}

function selectOption(index, button) {
    // Remove "selected" class from all buttons
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => btn.classList.remove("selected"));

    // Highlight the clicked button
    button.classList.add("selected");
    selectedAnswer = index;
}

nextBtn.onclick = () => {
    if (selectedAnswer === null) {
        alert("Please select an answer first!");
        return;
    }

    // Check if the answer is correct
    if (selectedAnswer === quizData[currentQuestionIndex].correct) {
        score++;
    }

    // Move to next or finish
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreText.innerText = `You scored ${score} out of ${quizData.length}!`;
}

restartBtn.onclick = () => {
    score = 0;
    currentQuestionIndex = 0;
    resultContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    loadQuestion();
};

// --- JOKE GENERATOR FUNCTION ---

jokeBtn.onclick = () => {
    // Pick a random number between 0 and 4
    const randomIndex = Math.floor(Math.random() * jokes.length);
    jokeDisplay.innerText = jokes[randomIndex];
};

// Initialize the first question on page load
loadQuestion();