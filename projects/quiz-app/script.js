// ── Question bank ────────────────────────────────────────
const questions = [
  {
    q:    'What does HTML stand for?',
    opts: ['HyperText Markup Language', 'High Transfer Markup Language', 'HyperText Main Language', 'Home Tool Markup Language'],
    ans:  0,
  },
  {
    q:    'Which data structure uses LIFO (Last In, First Out)?',
    opts: ['Queue', 'Stack', 'Array', 'Linked List'],
    ans:  1,
  },
  {
    q:    'What is the time complexity of binary search?',
    opts: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
    ans:  2,
  },
  {
    q:    'Which of these is NOT a JavaScript data type?',
    opts: ['String', 'Boolean', 'Integer', 'Symbol'],
    ans:  2,
  },
  {
    q:    'What does CSS stand for?',
    opts: ['Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'],
    ans:  2,
  },
  {
    q:    'In Python, what keyword is used to define a function?',
    opts: ['function', 'def', 'fn', 'define'],
    ans:  1,
  },
  {
    q:    'Which HTTP method is used to send data to a server to create a resource?',
    opts: ['GET', 'DELETE', 'PUT', 'POST'],
    ans:  3,
  },
  {
    q:    'What does RAM stand for?',
    opts: ['Random Access Memory', 'Read Arranged Memory', 'Rapid Access Module', 'Read Access Memory'],
    ans:  0,
  },
  {
    q:    'Which of these is a version control system?',
    opts: ['Python', 'Git', 'CSS', 'Node.js'],
    ans:  1,
  },
  {
    q:    'What symbol is used for single-line comments in Python?',
    opts: ['//', '--', '#', '/* */'],
    ans:  2,
  },
];

// ── State ────────────────────────────────────────────────
let current  = 0;
let score    = 0;
let timer;
let timeLeft = 20;

// ── Start / restart ──────────────────────────────────────
function startQuiz() {
  current  = 0;
  score    = 0;
  document.getElementById('quizBox').style.display    = 'block';
  document.getElementById('resultsBox').style.display = 'none';
  showQuestion();
}

// ── Render current question ──────────────────────────────
function showQuestion() {
  clearInterval(timer);
  timeLeft = 20;
  updateTimer();
  timer = setInterval(tick, 1000);

  const q = questions[current];
  document.getElementById('questionNum').textContent   = `Question ${current + 1} / ${questions.length}`;
  document.getElementById('progressFill').style.width  = `${(current / questions.length) * 100}%`;
  document.getElementById('questionText').textContent  = q.q;
  document.getElementById('nextBtn').style.display     = 'none';

  const letters   = ['A', 'B', 'C', 'D'];
  const container = document.getElementById('optionsContainer');

  container.innerHTML = q.opts.map((opt, i) => `
    <button class="option" onclick="selectAnswer(this, ${i}, ${q.ans})">
      <span class="opt-letter">${letters[i]}</span>${opt}
    </button>
  `).join('');
}

// ── Countdown ────────────────────────────────────────────
function tick() {
  timeLeft--;
  updateTimer();
  if (timeLeft <= 5) document.getElementById('timer').classList.add('urgent');
  if (timeLeft === 0) { clearInterval(timer); revealAnswer(); }
}

function updateTimer() {
  document.getElementById('timer').textContent = `⏱ ${timeLeft}s`;
  if (timeLeft > 5) document.getElementById('timer').classList.remove('urgent');
}

// ── Handle answer selection ──────────────────────────────
function selectAnswer(btn, chosen, correct) {
  clearInterval(timer);
  document.querySelectorAll('.option').forEach(b => b.disabled = true);

  if (chosen === correct) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    revealCorrect(correct);
  }
  document.getElementById('nextBtn').style.display = 'block';
}

// ── Time ran out — reveal answer without scoring ─────────
function revealAnswer() {
  document.querySelectorAll('.option').forEach(b => b.disabled = true);
  revealCorrect(questions[current].ans);
  document.getElementById('nextBtn').style.display = 'block';
}

function revealCorrect(idx) {
  document.querySelectorAll('.option')[idx].classList.add('correct');
}

// ── Move to next question or show results ────────────────
function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// ── Results screen ───────────────────────────────────────
function showResults() {
  clearInterval(timer);
  document.getElementById('quizBox').style.display    = 'none';
  document.getElementById('resultsBox').style.display = 'block';
  document.getElementById('scoreNum').textContent     = score;

  const pct = (score / questions.length) * 100;
  let msg, sub;

  if (pct === 100) {
    msg = 'Perfect Score! 🏆';
    sub = 'Outstanding! You aced every question.';
  } else if (pct >= 80) {
    msg = 'Excellent Work! 🌟';
    sub = 'You really know your CS fundamentals!';
  } else if (pct >= 60) {
    msg = 'Good Job! 👍';
    sub = 'Solid performance. Keep studying!';
  } else if (pct >= 40) {
    msg = 'Keep Going! 💪';
    sub = "A bit more practice and you'll get there.";
  } else {
    msg = "Don't Give Up! 📚";
    sub = 'Review the material and try again.';
  }

  document.getElementById('resultMsg').textContent = msg;
  document.getElementById('resultSub').textContent = sub;
}

// ── Kick off the quiz ────────────────────────────────────
startQuiz();
