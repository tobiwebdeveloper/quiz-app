const quiz = document.getElementById("quiz");
const quizHeader = document.getElementById("quiz-header");
const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const quizActions = document.getElementById("quiz-actions");
const nextButton = document.getElementById("next-button");

const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");
const difficultyButtons = document.querySelectorAll(".difficulty-button");

const results = document.getElementById("results");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");


const questions = {
    easy: [
  {
        question: "Who won the 2026 FIFA World Cup",
        answers: [
            "Argentina",
            "Spain",
            "France",
            "Brazil",
        ],
        correctAnswer: "Spain"    
    },
    {
        question: "Who won the 2026 FIFA World Cup Golden Boot?",
        answers: [
            "Harry Kane",
            "Lionel Messi",
            "Kylian Mbappé",
            "Erling Haaland"
        ],
        correctAnswer: "Kylian Mbappé"    
    },
    {
        question: "Which club won the 2025/26 Premier League League?",
        answers: [
            "Liverpool",
            "Manchester City",
            "Arsenal",
            "Chelsea"
        ],
        correctAnswer: "Arsenal"    
    },
    {
        question: "Which club won the 2025/26 Champions League?",
        answers: [
            "Arsenal",
            "Real Madrid",
            "Bayern Munich",
            "Paris Saint-Germain"
        ],
        correctAnswer: "Paris Saint-Germain"    
    },
    {
        question: "Which country hosted the 2026 World Cup alongside Canada and Mexico?",
        answers: [
            "Brazil",
            "United States",
            "Spain",
            "England"
        ],
        correctAnswer: "United States"    
    }
    ],
    medium: [
        {
            question: "Who did Spain beat in the 2026 World Cup final?",
             answers: [
                "France",
                "Brazil",
                "Argentina",
                "Portugal"
            ],
            correctAnswer: "Argentina"
        },
        {
            question: "What was the score in the 2026 World Cup final after extra time?",
             answers: [
                "Spain 2-1 Argentina",
                "Spain 1-0 Argentina",
                "Spain 1-1 Argentina",
                "Spain 2-0 Argentina"
            ],
            correctAnswer: "Spain 1-0 Argentina"
        },
        {
            question: "Which team did PSG beat in the 2026 Champions League final?",
             answers: [
                "Real Madrid",
                "Arsenal",
                "Bayern Munich",
                "Barcelona"
            ],
            correctAnswer: "Arsenal"
        },
        {
            question: "How did PSG win the 2026 Champions League final?",
             answers: [
                "2-0 in normal time",
                "3-1 in extra time",
                "On penalties after a 1-1 draw",
                "Golden goal"
            ],
            correctAnswer: "On penalties after a 1-1 draw"
        },
        {
            question: "How many goals did Mbappé score at the 2026 World Cup?",
            answers: [
                "7",
                "8",
                "9",
                "10"
            ],
            correctAnswer: "10"
        }
    ],
    hard: [
        {
            question: "Which player scored Spain's winning goal in the 2026 World Cup final?",
            answers: [
                "Lamine Yamal",
                "Nico Williams",
                "Ferran Torres",
                "Mikel Merino"
            ],
            correctAnswer: "Ferran Torres"
        },
        {
            question: "In which minute was Spain's winning goal scored?",
            answers: [
                "96th",
                "101st",
                "106th",
                "112th"
            ],
            correctAnswer: "106th"
        },
        {
            question: "Where was the 2026 World Cup final played?",
            answers: [
                "SoFi Stadium",
                "New York New Jersey Stadium",
                "AT&T Stadium",
                "Estadio Azteca"
            ],
            correctAnswer: "New York New Jersey Stadium"
        },
        {
            question: "Which player was named UEFA Champions League Player of the Season for 2025/26?",
            answers: [
                "Vitinha",
                "Ousmane Dembélé",
                "Khvicha Kvaratskhelia",
                "Achraf Hakimi"
            ],
            correctAnswer: "Khvicha Kvaratskhelia"
        },
        {
            question: "By winning the 2026 World Cup, how many men's World Cup titles does Spain now have?",
            answers: [
                "1",
                "2",
                "3",
                "4"
            ],
            correctAnswer: "2"
        }
    ]
}

let currentQuestion = 0;
let score = 0;
let selectedDifficulty = "";

// showStartScreen()
function startQuiz(){
        if (selectedDifficulty === "") {
            return;
        }
    startScreen.style.display = "none";
    quiz.style.display = "flex";
    loadQuestion();
 }
function loadQuestion(){
    const questionData = questions[selectedDifficulty][currentQuestion];
    question.textContent = questionData.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} out of ${questions[selectedDifficulty].length}`;
    answers.innerHTML = "";

    const shuffledAnswers = [...questionData.answers].sort(() => Math.random() - 0.5);
    
    shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer");

        button.addEventListener("click", () => {
            checkAnswer(answer, button);

            document.querySelectorAll(".answer").forEach(button => {
                button.disabled = true;
            })

        });
        answers.appendChild(button);
    });
       
    
}
function checkAnswer(selectedAnswer, selectedButton) {
    const questionData = questions[selectedDifficulty][currentQuestion];
    if (selectedAnswer === questionData.correctAnswer){
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
    }
    const answerButtons = document.querySelectorAll(".answer");

    answerButtons.forEach(button => {
        if (button.textContent === questionData.correctAnswer) {
            button.classList.add("correct");
        }
    });
    
}
function nextQuestion(){
    currentQuestion++;
    loadQuestion();
}
function showResults(){
    quiz.style.display = "none";
    results.style.display = "flex";
    finalScore.textContent = `${score} out of ${questions[selectedDifficulty].length}`;
}
function restartQuiz(){
    currentQuestion = 0;
    score = 0;

    startScreen.style.display = "flex";
    results.style.display = "none";
}

difficultyButtons.forEach(button => {
    button.addEventListener("click", () => {
        difficultyButtons.forEach(button => {
            button.classList.remove("active");
        });
        button.classList.add("active");

        selectedDifficulty = button.dataset.difficulty;
    });
});
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", () => {
    if (currentQuestion >= questions[selectedDifficulty].length - 1){
        showResults();
    }
    else {
        nextQuestion();
    }
})
restartButton.addEventListener("click", restartQuiz);