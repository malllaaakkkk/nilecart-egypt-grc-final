const scenarios = [
  {
    topic: 'التصيد وحماية الدخول',
    prompt: 'وصلك بريد عاجل يقول إن حساب الموظف هيتوقف خلال ساعة، وفيه رابط غريب لإعادة تعيين كلمة المرور. تعمل إيه؟',
    options: ['أفتح الرابط بسرعة وأدخل كلمة المرور.', 'ما أفتحش الرابط، وأبلّغ عنه من خلال قناة الإبلاغ المعتمدة.', 'أحوّل الرسالة لزميل وأسأله يجرب الرابط.'],
    correctIndex: 1,
    explanation: 'الاستعجال والرابط غير المعروف علامتان شائعتان للتصيد. لا تفتح الرابط؛ استخدم بوابة الدخول المحفوظة أو قناة الإبلاغ الرسمية.',
    control: 'يرتبط بـR2 (اختراق الحسابات) وCT7 (التوعية).'
  },
  {
    topic: 'المصادقة متعددة العوامل',
    prompt: 'ظهر إشعار موافقة MFA على موبايلك، مع إنك ما حاولتش تسجل دخول. تختار إيه؟',
    options: ['أوافق عشان الإشعار يختفي.', 'أرفض الطلب وأبلّغ مسؤول التقنية عن محاولة غير متوقعة.', 'أرسل كود الموافقة لزميلي ليتأكد منه.'],
    correctIndex: 1,
    explanation: 'الموافقة غير المطلوبة قد تعني أن شخصًا آخر يحاول الدخول. ارفضها ولا تشارك رموز المصادقة، وبلّغ عنها.',
    control: 'يرتبط بـR2 وR8 وCT1 (MFA).'
  },
  {
    topic: 'حماية بيانات العملاء',
    prompt: 'زميلك طلب إرسال ملف فيه بيانات توصيل العملاء إلى بريده الشخصي عشان يشتغل من البيت. التصرف الآمن؟',
    options: ['أرسله طالما هو زميل في الشركة.', 'ما تبعتش الملف؛ استخدم قناة الشركة المعتمدة وبأقل بيانات لازمة وبعد التأكد من الصلاحية.', 'أرفعه على أي خدمة مشاركة مجانية.'],
    correctIndex: 1,
    explanation: 'البريد الشخصي والخدمات غير المعتمدة تقلل السيطرة على بيانات العملاء. استخدم القناة المؤسسية المصرح بها وطبّق أقل قدر من البيانات.',
    control: 'يرتبط بـR3 (الوصول لبيانات أكثر من الحاجة) وCT6 (مشاركة الملفات الآمنة).'
  },
  {
    topic: 'كلمات المرور والحسابات',
    prompt: 'زميل مستعجل طلب كلمة مرورك عشان ينهي مهمة على حسابك. تعمل إيه؟',
    options: ['أديها له وأغيرها بعدين.', 'ما أشاركهاش؛ يطلب حسابه أو صلاحية مناسبة من المسؤول.', 'أكتبها في رسالة داخل مجموعة العمل.'],
    correctIndex: 1,
    explanation: 'الحساب شخصي لتحديد المسؤولية، ومشاركة كلمة المرور تلغي أثر ضوابط الوصول وسجل التدقيق. اطلب منح صلاحية مستقلة حسب الدور.',
    control: 'يرتبط بـR2 وR3 وضوابط التحكم في الوصول.'
  },
  {
    topic: 'وسائط التخزين المجهولة',
    prompt: 'لقيت USB مجهول في المكتب وعليه ملصق "ملفات الطلبات المهمة". إيه الصح؟',
    options: ['أوصله بجهاز الشغل وأفحص الملفات.', 'ما أوصلوش؛ أسلمه للمسؤول أو أبلغ فريق التقنية.', 'أجربه على جهاز زميل.'],
    correctIndex: 1,
    explanation: 'الوسيط المجهول ممكن ينقل برمجيات ضارة أو يعرّض البيانات للخطر. لا توصله بأي جهاز عمل، وبلّغ الجهة المسؤولة.',
    control: 'يرتبط بمخاطر حماية الأنظمة والبيانات، ومنها R5 وR6.'
  },
  {
    topic: 'النسخ الاحتياطي والتغييرات المالية',
    prompt: 'طلب منك شخص عبر محادثة غير رسمية تعديل تقرير مدفوعات أو إعادة تصديره بسرعة، من غير موافقة ثانية موثقة. تعمل إيه؟',
    options: ['أنفذ الطلب لتفادي التأخير.', 'أوقف التنفيذ وأتبع مسار التحقق والموافقة الرسمي، ولا أستبدل نسخة احتياطية سليمة.', 'أرسل نسخة التقرير إلى بريده الشخصي للتأكيد.'],
    correctIndex: 1,
    explanation: 'طلبات تغيير التقارير المالية تحتاج تحققًا وموافقة حسب السياسة. احتفظ بسجل واضح، ولا تستخدم قناة شخصية أو تعبث بنسخ الاستعادة.',
    control: 'يرتبط بـR4 (سلامة النسخ الاحتياطية) وR7 (تغيير تقارير المدفوعات) وCT3/CT8.'
  }
];

function calculateScore(answers, items = scenarios) {
  return items.reduce((total, scenario, index) => total + (answers[index] === scenario.correctIndex ? 1 : 0), 0);
}

function scoreMessage(score, total) {
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return '';
  if (score === total) return 'ممتاز! اختياراتك كانت آمنة في كل المواقف المعروضة.';
  if (score >= Math.ceil(total * 0.6)) return 'أداء جيد. راجع شرح المواقف التي فاتتك، ثم جرّب التدريب مرة أخرى.';
  return 'راجع أساسيات التصيد وحماية الحسابات والبيانات، وبعدها أعد التدريب.';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { scenarios, calculateScore, scoreMessage };
}

if (typeof document !== 'undefined') {
  const byId = (id) => document.getElementById(id);
  const welcome = byId('welcome-screen');
  const questionScreen = byId('question-screen');
  const feedbackScreen = byId('feedback-screen');
  const resultsScreen = byId('results-screen');
  const answerOptions = byId('answer-options');
  let currentIndex = 0;
  let answers = [];

  function showScreen(screen) {
    [welcome, questionScreen, feedbackScreen, resultsScreen].forEach((item) => { item.hidden = item !== screen; });
  }

  function renderQuestion() {
    const item = scenarios[currentIndex];
    byId('question-counter').textContent = `السؤال ${currentIndex + 1} من ${scenarios.length}`;
    byId('scenario-topic').textContent = item.topic;
    byId('scenario-title').textContent = `الموقف ${currentIndex + 1}`;
    byId('scenario-prompt').textContent = item.prompt;
    answerOptions.replaceChildren();
    item.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-option';
      button.textContent = option;
      button.addEventListener('click', () => submitAnswer(index));
      answerOptions.appendChild(button);
    });
    const progress = Math.round((currentIndex / scenarios.length) * 100);
    byId('progress-bar').style.width = `${progress}%`;
    byId('question-screen').querySelector('[role="progressbar"]').setAttribute('aria-valuenow', String(currentIndex));
    showScreen(questionScreen);
  }

  function submitAnswer(selectedIndex) {
    const item = scenarios[currentIndex];
    answers[currentIndex] = selectedIndex;
    const correct = selectedIndex === item.correctIndex;
    const panel = byId('feedback-screen');
    panel.classList.toggle('is-wrong', !correct);
    byId('feedback-icon').textContent = correct ? '✓' : '!';
    byId('feedback-status').textContent = correct ? 'إجابة آمنة' : 'اختيار غير آمن';
    byId('feedback-explanation').textContent = item.explanation;
    byId('feedback-control').textContent = item.control;
    byId('next-button').textContent = currentIndex === scenarios.length - 1 ? 'اعرض النتيجة' : 'السؤال التالي';
    showScreen(feedbackScreen);
  }

  function showResults() {
    const score = calculateScore(answers);
    const percent = Math.round((score / scenarios.length) * 100);
    byId('score-value').textContent = `${score} من ${scenarios.length}`;
    byId('score-percent').textContent = `${percent}٪`;
    byId('score-message').textContent = scoreMessage(score, scenarios.length);
    const list = byId('review-list');
    list.replaceChildren();
    scenarios.forEach((item, index) => {
      const li = document.createElement('li');
      const safe = answers[index] === item.correctIndex;
      li.innerHTML = `<span class="${safe ? 'review-correct' : 'review-wrong'}">${safe ? 'إجابة آمنة' : 'راجع الموقف'}:</span> ${item.topic} — ${item.options[item.correctIndex]}`;
      list.appendChild(li);
    });
    byId('progress-bar').style.width = '100%';
    showScreen(resultsScreen);
  }

  byId('start-button').addEventListener('click', () => { currentIndex = 0; answers = []; renderQuestion(); });
  byId('next-button').addEventListener('click', () => {
    if (currentIndex < scenarios.length - 1) { currentIndex += 1; renderQuestion(); }
    else showResults();
  });
  byId('retry-button').addEventListener('click', () => { currentIndex = 0; answers = []; renderQuestion(); });
}
