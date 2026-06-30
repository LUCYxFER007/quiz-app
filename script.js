const questions = [
    {
        question: "What is your Name?",
        answers: [
            { text: "Opt1", correct: true },
            { text: "Opt2", correct: false },
            { text: "Opt3", correct: false },
            { text: "Opt4", correct: false },
        ]
    },
    {
        question: "What is your Name?",
        answers: [
            { text: "Opt1", correct: true },
            { text: "Opt2", correct: false },
            { text: "Opt3", correct: false },
            { text: "Opt4", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const ansbtn = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        ansbtn.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = "none";

    while (ansbtn.firstChild) {
        ansbtn.removeChild(ansbtn.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(ansbtn.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextBtn.style.display = "block";
}

function showScore() {
    resetState();

    questionElement.innerHTML = `You Scored ${score} out of ${questions.length}!`;

    nextBtn.innerHTML = "Play Again";
    nextBtn.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();