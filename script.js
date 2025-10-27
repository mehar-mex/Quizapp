const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Java", correct: false },
      { text: "C", correct: false },
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Central Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style Sheets", correct: false },
      { text: "Creative Style System", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyperlinking Text Management Language", correct: false }
    ]
  },
  {
    question: "Which company developed JavaScript?",
    answers: [
      { text: "Netscape", correct: true },
      { text: "Microsoft", correct: false },
      { text: "Google", correct: false },
      { text: "IBM", correct: false }
    ]
  },
  {
    question: "What is the correct way to create a function in JavaScript?",
    answers: [
      { text: "function myFunction() {}", correct: true },
      { text: "create myFunction() {}", correct: false },
      { text: "def myFunction() {}", correct: false },
      { text: "func myFunction() {}", correct: false }
    ]
  },
  {
    question: "What does API stand for?",
    answers: [
      { text: "Application Programming Interface", correct: true },
      { text: "Advanced Programming Interface", correct: false },
      { text: "Application Process Interface", correct: false },
      { text: "Automated Programming Interface", correct: false }
    ]
  },
  {
    question: "Which method is used to add an element to the end of an array in JavaScript?",
    answers: [
      { text: "append()", correct: false },
      { text: "add()", correct: false },
      { text: "push()", correct: true },
      { text: "insert()", correct: false }
    ]
  },
  {
    question: "What is the default port number for HTTP?",
    answers: [
      { text: "443", correct: false },
      { text: "80", correct: true },
      { text: "8080", correct: false },
      { text: "3000", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to change the text color?",
    answers: [
      { text: "text-color", correct: false },
      { text: "font-color", correct: false },
      { text: "color", correct: true },
      { text: "text-style", correct: false }
    ]
  },
  {
    question: "What does SQL stand for?",
    answers: [
      { text: "Structured Query Language", correct: true },
      { text: "Simple Query Language", correct: false },
      { text: "Standard Query Language", correct: false },
      { text: "System Query Language", correct: false }
    ]
  },
  {
    question: "Which JavaScript method is used to select an element by its ID?",
    answers: [
      { text: "getElementById()", correct: true },
      { text: "selectById()", correct: false },
      { text: "getElement()", correct: false },
      { text: "findById()", correct: false }
    ]
  },
  {
    question: "Which HTTP status code indicates 'Not Found'?",
    answers: [
      { text: "200", correct: false },
      { text: "404", correct: true },
      { text: "500", correct: false },
      { text: "403", correct: false }
    ]
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startButton = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 60;
let timerInterval;
let questionAnswered = false;

startButton.addEventListener("click", () => {
  startScreen.style.display = "none";
  quizScreen.style.display = "block";
  startQuiz();
});

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  startTimer();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    button.addEventListener("click", () => selectAnswer(answer));
  });
}

function resetState() {
  nextButton.style.display = "none";
  resultElement.innerHTML = "";
  questionAnswered = false;
  clearInterval(timerInterval);
  timeLeft = 60;
  timerElement.innerHTML = timeLeft;
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(answer) {
  if (questionAnswered) return;
  questionAnswered = true;
  clearInterval(timerInterval);
  
  const buttons = answerButtons.querySelectorAll('button');
  buttons.forEach(btn => btn.disabled = true);
  
  if (answer.correct) {
    score++;
    resultElement.innerHTML = "✅ Correct!";
    resultElement.style.color = "green";
  } else {
    resultElement.innerHTML = "❌ Wrong!";
    resultElement.style.color = "red";
  }
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.innerHTML = timeLeft;
    
    if (timeLeft <= 10) {
      timerElement.style.color = "red";
    } else {
      timerElement.style.color = "#2d3748";
    }
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!questionAnswered) {
        questionAnswered = true;
        resultElement.innerHTML = "⏰ Time's up!";
        resultElement.style.color = "orange";
        const buttons = answerButtons.querySelectorAll('button');
        buttons.forEach(btn => btn.disabled = true);
        nextButton.style.display = "block";
      }
    }
  }, 1000);
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}! 🎉`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
  nextButton.addEventListener("click", () => {
    quizScreen.style.display = "none";
    startScreen.style.display = "block";
  });
}
