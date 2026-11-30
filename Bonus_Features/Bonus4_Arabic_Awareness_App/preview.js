// Optional static demo states for evidence screenshots; normal use has no query string and is unchanged.
window.addEventListener('DOMContentLoaded', () => {
  const mode = new URLSearchParams(window.location.search).get('preview');
  if (!['welcome', 'question', 'feedback', 'results'].includes(mode)) return;

  const ids = ['welcome-screen', 'question-screen', 'feedback-screen', 'results-screen'];
  for (const id of ids) document.getElementById(id).hidden = true;
  const item = scenarios[0];

  if (mode === 'welcome') {
    document.getElementById('welcome-screen').hidden = false;
    return;
  }

  if (mode === 'question') {
    document.getElementById('question-screen').hidden = false;
    document.getElementById('question-counter').textContent = 'السؤال ١ من ٦';
    document.getElementById('scenario-topic').textContent = item.topic;
    document.getElementById('scenario-title').textContent = 'الموقف ١';
    document.getElementById('scenario-prompt').textContent = item.prompt;
    const list = document.getElementById('answer-options');
    list.replaceChildren();
    item.options.forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-option';
      button.textContent = option;
      list.appendChild(button);
    });
    document.getElementById('progress-bar').style.width = '0%';
    return;
  }

  if (mode === 'feedback') {
    const panel = document.getElementById('feedback-screen');
    panel.hidden = false;
    document.getElementById('feedback-icon').textContent = '✓';
    document.getElementById('feedback-status').textContent = 'إجابة آمنة';
    document.getElementById('feedback-explanation').textContent = item.explanation;
    document.getElementById('feedback-control').textContent = item.control;
    document.getElementById('next-button').textContent = 'السؤال التالي';
    return;
  }

  if (mode === 'results') {
    document.getElementById('results-screen').hidden = false;
    document.getElementById('score-value').textContent = '٥ من ٦';
    document.getElementById('score-percent').textContent = '٨٣٪';
    document.getElementById('score-message').textContent = 'أداء جيد. راجع شرح المواقف التي فاتتك، ثم جرّب التدريب مرة أخرى.';
    const review = document.getElementById('review-list');
    review.replaceChildren();
    scenarios.forEach((scenario, index) => {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.className = index === 4 ? 'review-wrong' : 'review-correct';
      label.textContent = index === 4 ? 'راجع الموقف:' : 'إجابة آمنة:';
      li.append(label, document.createTextNode(` ${scenario.topic} — ${scenario.options[scenario.correctIndex]}`));
      review.appendChild(li);
    });
    return;
  }
});
