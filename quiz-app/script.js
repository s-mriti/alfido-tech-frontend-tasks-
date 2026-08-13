const els = {
  start: document.getElementById("startScreen"),
  quiz: document.getElementById("quizScreen"),
  result: document.getElementById("resultScreen"),
  startBtn: document.getElementById("startBtn"),
  nextBtn: document.getElementById("nextBtn"),
  restartBtn: document.getElementById("restartBtn"),
  questionCount: document.getElementById("questionCount"),
  scoreLive: document.getElementById("scoreLive"),
  progressBar: document.getElementById("progressBar"),
  questionText: document.getElementById("questionText"),
  answers: document.getElementById("answers"),
  scoreSummary: document.getElementById("scoreSummary"),
  scoreMessage: document.getElementById("scoreMessage"),
};

let currentIndex = 0;
let score = 0;
let answered = false;

els.startBtn.addEventListener("click", startQuiz);
els.nextBtn.addEventListener("click", nextQuestion);
els.restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  answered = false;

  els.start.hidden = true;
  els.result.hidden = true;
  els.quiz.hidden = false;

  showQuestion();
}

function showQuestion() {
  answered = false;
  els.nextBtn.disabled = true;
  els.nextBtn.textContent = currentIndex === QUESTIONS.length - 1 ? "Finish" : "Next";

  const q = QUESTIONS[currentIndex];
  els.questionCount.textContent = `Question ${currentIndex + 1} of ${QUESTIONS.length}`;
  els.scoreLive.textContent = `Score: ${score}`;
  els.progressBar.style.width = `${(currentIndex / QUESTIONS.length) * 100}%`;
  els.questionText.textContent = q.question;

  els.answers.innerHTML = "";
  q.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(i, btn));
    els.answers.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[currentIndex];
  const buttons = Array.from(els.answers.children);

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex) {
      btn.classList.add("answer--correct");
    } else if (i === selectedIndex) {
      btn.classList.add("answer--wrong");
    }
  });

  if (selectedIndex === q.correctIndex) {
    score++;
    els.scoreLive.textContent = `Score: ${score}`;
  }

  els.nextBtn.disabled = false;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= QUESTIONS.length) {
    showResult();
  } else {
    showQuestion();
  }
}

function showResult() {
  els.progressBar.style.width = "100%";
  els.quiz.hidden = true;
  els.result.hidden = false;

  const total = QUESTIONS.length;
  const pct = Math.round((score / total) * 100);
  els.scoreSummary.textContent = `${score} / ${total}`;
  els.scoreMessage.textContent = resultMessage(pct);
}

function resultMessage(pct) {
  if (pct === 100) return "Perfect score! You know your JavaScript.";
  if (pct >= 70) return "Great job! Solid understanding.";
  if (pct >= 40) return "Not bad — a bit more practice and you'll nail it.";
  return "Keep learning — try again to improve your score.";
}
