import { getQuestions, UNITS } from './data/questions.js';

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (e) {
    console.log(`❌ ${name}: ${e.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// Test 1: every unit has exactly 10 questions
test('each unit has 10 questions', () => {
  Object.entries(UNITS).forEach(([num, unit]) => {
    assert(unit.questions.length === 10, `Unit ${num} has ${unit.questions.length} questions`);
  });
});

// Test 2: every question has a valid correct index
test('all correct indexes are valid', () => {
  Object.entries(UNITS).forEach(([num, unit]) => {
    unit.questions.forEach(q => {
      assert(q.correct >= 0 && q.correct <= 3, `Question ${q.id} has invalid correct index: ${q.correct}`);
    });
  });
});

console.log(`\n${passed} passed, ${failed} failed`);