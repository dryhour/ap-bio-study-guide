import { getQuestions } from './data/questions.js';

const params = new URLSearchParams(window.location.search);
const unitNum = params.get('unit');
const questions = getQuestions(unitNum);

let current = 0;
let score = 0;
let selected = null;
let answers = [];

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const progressEl = document.getElementById('progress');

function showQuestion() {
  selected = null;
  const q = questions[current];
  progressEl.textContent = `${current + 1} / ${questions.length}`;
  questionEl.textContent = q.question;
  choicesEl.innerHTML = '';

  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    choicesEl.appendChild(btn);
  });

  const confirmBtn = document.createElement('button');
  confirmBtn.className = 'confirm-btn';
  confirmBtn.textContent = 'Confirm';
  confirmBtn.disabled = true;
  confirmBtn.id = 'confirm-btn';
  confirmBtn.addEventListener('click', () => handleAnswer(selected, q));
  choicesEl.appendChild(confirmBtn);
}

function selectAnswer(index, btn) {
  selected = index;
  document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  document.getElementById('confirm-btn').disabled = false;
}

function handleAnswer(index, q) {
  const allBtns = choicesEl.querySelectorAll('.choice-btn');
  answers.push(index);
  allBtns.forEach(btn => {
    btn.disabled = true;
    btn.classList.remove('selected');
  });
  document.getElementById('confirm-btn').remove();

  if (index === q.correct) {
    score++;
    allBtns[index].classList.add('correct');
  } else {
    allBtns[index].classList.add('incorrect');
    allBtns[q.correct].classList.add('correct');
  }

  const explanation = document.createElement('p');
  explanation.className = 'explanation';
  explanation.textContent = q.explanation;
  choicesEl.appendChild(explanation);

  const nextBtn = document.createElement('button');
  nextBtn.className = 'next-btn';
  nextBtn.textContent = current + 1 < questions.length ? 'Next Question →' : 'See Results →';
  nextBtn.addEventListener('click', () => {
    current++;
    if (current < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  });
  choicesEl.appendChild(nextBtn);
}

function showScore() {
  const card = document.getElementById('quiz-card');

  let reviewHTML = questions.map((q, i) => {
    const userAnswer = answers[i];
    const isCorrect = userAnswer === q.correct;
    return `
      <div class="review-item ${isCorrect ? 'review-correct' : 'review-incorrect'}">
        <p class="review-question">${i + 1}. ${q.question}</p>
        <p class="review-answer">Your answer: ${q.choices[userAnswer]}</p>
        ${!isCorrect ? `<p class="review-correct-answer">Correct answer: ${q.choices[q.correct]}</p>` : ''}
        <p class="review-explanation">${q.explanation}</p>
      </div>
    `;
  }).join('');

  card.innerHTML = `
    <h2>Quiz Complete!</h2>
    <p class="final-score">${score} / ${questions.length}</p>
    <div class="review">${reviewHTML}</div>
    <a href="index.html" class="back-btn">← Back to Home</a>
  `;
}

showQuestion();