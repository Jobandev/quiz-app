const questionEl = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "High Tech Modern Language",
    ],
    correct: 1,
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "JavaScript", "Java"],
    correct: 2,
  },
  // {
  //   question: "What does CSS stand for?",
  //   options: [
  //     "Creative Style Sheets",
  //     "Cascading Style Sheets",
  //     "Computer Style Sheets",
  //     "Colorful Style Sheets",
  //   ],
  //   correct: 1,
  // },
  // {
  //   question: "Inside which HTML element do we put JavaScript?",
  //   options: ["<js>", "<scripting>", "<script>", "<javascript>"],
  //   correct: 2,
  // },
  // {
  //   question: "Which company developed JavaScript?",
  //   options: ["Microsoft", "Sun Microsystems", "Netscape", "Google"],
  //   correct: 2,
  // },
  // {
  //   question: "Which HTML attribute is used to define inline styles?",
  //   options: ["class", "styles", "style", "font"],
  //   correct: 2,
  // },
  // {
  //   question: "Which property is used to change text color in CSS?",
  //   options: ["text-color", "color", "font-color", "background-color"],
  //   correct: 1,
  // },
  // {
  //   question: "What does DOM stand for?",
  //   options: [
  //     "Document Object Model",
  //     "Data Object Management",
  //     "Digital Ordinance Model",
  //     "Desktop Object Model",
  //   ],
  //   correct: 0,
  // },
  // {
  //   question: "Which symbol is used for comments in JavaScript?",
  //   options: ["<!-- -->", "#", "//", "/* */"],
  //   correct: 2,
  // },
  // {
  //   question: "Which operator is used to assign a value to a variable?",
  //   options: ["-", "=", "*", ":"],
  //   correct: 1,
  // },
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
  const current = questions[currentQuestionIndex];
  questionEl.textContent = current.question;

  optionsContainer.innerHTML = "";

  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(btn);
  });

  nextBtn.disabled = true; 
}

function selectAnswer(selectedIndex) {
  const current = questions[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".option-btn");

  optionButtons.forEach((btn, index) => {
    if (index === current.correct) {
      btn.classList.add("correct");
    }
    if (index === selectedIndex && index !== current.correct) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selectedIndex === current.correct) {
    score++;
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = "Quiz Completed! 🎉";
  optionsContainer.innerHTML = "";
  nextBtn.style.display = "none";
  resultBox.style.display = "inline-block";
  scoreEl.textContent = `${score} / ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.style.display = "inline-block";
  resultBox.style.display = "none";
  loadQuestion();
});

// Load first question
loadQuestion();
