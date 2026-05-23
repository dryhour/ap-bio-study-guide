import { UNITS } from './data/questions.js';

const grid = document.getElementById('unit-grid');

Object.entries(UNITS).forEach(([unitNum, unit]) => {
  const btn = document.createElement('button');
  btn.className = 'unit-btn';
  btn.textContent = `Unit ${unitNum}: ${unit.title}`;

  if (unit.questions.length === 0) {
    btn.disabled = true;
    btn.style.opacity = '0.4';
    btn.style.cursor = 'not-allowed';
  } else {
    btn.addEventListener('click', () => {
      window.location.href = `quiz.html?unit=${unitNum}`;
    });
  }

  grid.appendChild(btn);
});