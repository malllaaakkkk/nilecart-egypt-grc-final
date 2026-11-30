const assert = require('node:assert/strict');
const { scenarios, calculateScore, scoreMessage } = require('./script.js');

assert.equal(scenarios.length, 6, 'The app must contain at least five scenarios.');
for (const scenario of scenarios) {
  assert.ok(scenario.prompt.length > 0, 'Every scenario needs a prompt.');
  assert.ok(scenario.options.length >= 3, 'Every scenario needs clear answer choices.');
  assert.ok(Number.isInteger(scenario.correctIndex) && scenario.correctIndex >= 0 && scenario.correctIndex < scenario.options.length, 'Every scenario needs a valid safe answer.');
  assert.ok(scenario.explanation.length > 0, 'Every scenario needs feedback.');
  assert.ok(scenario.control.length > 0, 'Every scenario needs a project/control link.');
}

const allCorrect = scenarios.map((item) => item.correctIndex);
assert.equal(calculateScore(allCorrect), scenarios.length, 'All correct answers should earn full marks.');
assert.equal(calculateScore(scenarios.map(() => -1)), 0, 'All incorrect answers should earn zero.');
assert.equal(calculateScore([scenarios[0].correctIndex]), 1, 'Partial answers are counted only for answered questions.');
assert.match(scoreMessage(scenarios.length, scenarios.length), /ممتاز/);
assert.match(scoreMessage(4, 6), /جيد/);
assert.match(scoreMessage(1, 6), /راجع/);

console.log(`PASS: ${scenarios.length} scenarios validated; answer keys, feedback, links, and score bands work.`);
