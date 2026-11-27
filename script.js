/*
 * Marion's guided romantic experience — 10-feature upgrade
 * Replace only the existing script.js. Keep index.html, styles.css and your
 * personal gallery/photos exactly as they are.
 */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = $('#toast');
  const menuToggle = $('#menuToggle');
  const siteNav = $('#siteNav');
  const main = $('main');
  const finalSection = $('#final');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  // Ten extra experiences are created from JavaScript. This keeps the update
  // additive, and it leaves Marion's existing gallery markup and photo files alone.
  const featureMarkup = [
    {
      id: 'feature-compliments', label: 'Compliment corner', short: 'A little reminder',
      eyebrow: 'A LITTLE REMINDER 💗', title: 'A compliment, <em>just for you.</em>',
      intro: 'Tap the button whenever you need a reminder of how appreciated you are.',
      body: `<div class="extra-card compliment-card"><div class="extra-symbol">🌷</div><p class="extra-output" id="complimentOutput" aria-live="polite">Marion, your presence can make an ordinary day feel special. 💗</p><button class="extra-button" id="complimentButton" type="button">Give me a compliment ✨</button></div>`
    },
    {
      id: 'feature-quiz', label: 'Little love quiz', short: 'A playful quiz',
      eyebrow: 'A LITTLE GAME FOR TWO 🎀', title: 'The little <em>us quiz.</em>',
      intro: 'Three light-hearted questions about the things that help a connection grow. Choose the answer that feels right.',
      body: `<div class="extra-card quiz-card"><div class="quiz-meta" id="quizMeta">QUESTION 1 OF 3</div><h3 id="quizQuestion">What helps a relationship grow stronger?</h3><div class="quiz-options" id="quizOptions"><button type="button" data-answer="0">Trust, honesty and kindness 💞</button><button type="button" data-answer="1">Expecting each other to read minds 🤭</button><button type="button" data-answer="2">Never making time to talk 📵</button></div><p class="extra-output" id="quizFeedback" aria-live="polite">Choose an answer to begin.</p><button class="extra-button" id="quizNext" type="button" hidden>Next question →</button><button class="extra-button extra-secondary" id="quizAgain" type="button" hidden>Play again ↻</button></div>`
    },
    {
      id: 'feature-jar', label: 'Love-note jar', short: 'A note from the heart',
      eyebrow: 'A JAR FULL OF KIND WORDS 💌', title: 'Pick a note <em>from the jar.</em>',
      intro: 'Every tap opens a different little message. Save the ones that make you smile.',
      body: `<div class="extra-card jar-card"><div class="jar-illustration" aria-hidden="true">🫙<span>♡</span></div><p class="extra-output" id="jarNote" aria-live="polite">There are kind words waiting inside. Open the jar, Marion. 💗</p><button class="extra-button" id="jarButton" type="button">Open a love note 💌</button></div>`
    },
    {
      id: 'feature-date', label: 'Date idea spinner', short: 'A little plan together',
      eyebrow: 'SOMETHING TO LOOK FORWARD TO 🌸', title: 'Spin for a <em>little date idea.</em>',
      intro: 'Simple ideas for spending meaningful time together. The best moments do not have to be expensive.',
      body: `<div class="extra-card date-card"><div class="date-orbit" aria-hidden="true">🌷</div><p class="extra-output" id="dateIdea" aria-live="polite">What shall we plan for our next little moment together?</p><button class="extra-button" id="dateButton" type="button">Spin for an idea 🎡</button></div>`
    },
    {
      id: 'feature-hearts-game', label: 'Catch the hearts', short: 'A tiny heart game',
      eyebrow: 'READY, SET, COLLECT! 💕', title: 'Catch the <em>floating hearts.</em>',
      intro: 'A tiny 15-second game. Tap the heart as it appears and see how many you can collect.',
      body: `<div class="extra-card game-card"><div class="game-stats"><span>TIME <strong id="gameTime">15</strong>s</span><span>HEARTS <strong id="gameScore">0</strong></span></div><div class="heart-playfield" id="heartPlayfield"><p id="gameMessage">Press start when you are ready, Marion. 💗</p><button class="catch-heart" id="catchHeart" type="button" aria-label="Catch the heart" hidden>♥</button></div><button class="extra-button" id="gameStart" type="button">Start the game ▶</button><p class="game-result" id="gameResult" aria-live="polite"></p></div>`
    },
    {
      id: 'feature-reel', label: 'Memory reel', short: 'A stroll through memories',
      eyebrow: 'A FEW MOMENTS TO REVISIT 📸', title: 'Our memories, <em>one by one.</em>',
      intro: 'Take a little stroll through the photos already in your gallery. Your pictures stay where you placed them.',
      body: `<div class="extra-card reel-card"><div class="reel-frame"><img id="reelImage" alt="A memory from the gallery" /><p id="reelEmpty" hidden>No gallery photos were found yet. Add pictures to the Our memories section and they will appear here. 🌷</p></div><p class="reel-caption" id="reelCaption" aria-live="polite"></p><div class="reel-controls"><button class="extra-button extra-secondary" id="reelPrevious" type="button">← Previous</button><span id="reelCount">0 / 0</span><button class="extra-button" id="reelNext" type="button">Next →</button></div></div>`
    },
    {
      id: 'feature-mood', label: 'Mood check-in', short: 'A little check-in',
      eyebrow: 'HOW IS YOUR HEART TODAY? 🌙', title: 'A little <em>check-in.</em>',
      intro: 'Choose the mood closest to how you feel. There is a gentle message for each one.',
      body: `<div class="extra-card mood-card"><div class="mood-options" id="moodOptions"><button type="button" data-mood="happy">Happy 😊</button><button type="button" data-mood="tired">Tired 🌙</button><button type="button" data-mood="stressed">A lot on my mind 🌧️</button><button type="button" data-mood="excited">Excited ✨</button><button type="button" data-mood="quiet">Quiet today 🌷</button></div><p class="extra-output" id="moodMessage" aria-live="polite">Whatever your mood, Marion, you deserve patience, kindness and a little care. 💗</p></div>`
    },
    {
      id: 'feature-secret', label: 'Secret message', short: 'A tiny secret',
      eyebrow: 'A LITTLE SECRET FOR YOU 🔐', title: 'Can you unlock <em>your note?</em>',
      intro: 'A simple playful lock. Hint: type the first name of the person this little website celebrates.',
      body: `<div class="extra-card secret-card"><label for="secretCode">Your secret word</label><div class="secret-form"><input id="secretCode" type="text" maxlength="24" autocomplete="off" placeholder="Enter the secret word" /><button class="extra-button" id="secretUnlock" type="button">Unlock ♡</button></div><p class="extra-output" id="secretMessage" aria-live="polite">A little surprise is waiting behind the right word. 🌹</p></div>`
    },
    {
      id: 'feature-future', label: 'Our future wishes', short: 'Dreams to grow together',
      eyebrow: 'LITTLE DREAMS, STEP BY STEP 🌱', title: 'Things I hope <em>we build together.</em>',
      intro: 'Choose up to three wishes that you would love to carry into the days ahead.',
      body: `<div class="extra-card future-card"><div class="future-options" id="futureOptions"><button type="button" data-wish="Keep communicating with honesty">Honest conversations 💬</button><button type="button" data-wish="Support each other’s goals">Support each other’s goals 🌟</button><button type="button" data-wish="Make time for simple moments">More simple moments ☕</button><button type="button" data-wish="Explore new places together">Explore new places 🗺️</button><button type="button" data-wish="Celebrate each other’s progress">Celebrate every win 🎉</button><button type="button" data-wish="Keep learning and growing together">Keep growing together 🌱</button></div><p class="future-count" id="futureCount" aria-live="polite">0 of 3 wishes selected</p><button class="extra-button" id="futureBuild" type="button">Make our little wish list 💗</button><p class="extra-output" id="futureMessage" aria-live="polite"></p></div>`
    },
    {
      id: 'feature-appreciation', label: 'Reasons I appreciate you', short: 'A few things I treasure',
      eyebrow: 'A LITTLE APPRECIATION WALL 💖', title: 'A few things I <em>appreciate about you.</em>',
      intro: 'Tap each card to turn it over and reveal a reason. There is no particular order; every one matters.',
      body: `<div class="appreciation-grid" id="appreciationGrid"><button class="appreciation-card" type="button"><span class="appreciation-front">Your kindness <b>♡</b></span><span class="appreciation-back">The care you show in little ways means a lot. 🌷</span></button><button class="appreciation-card" type="button"><span class="appreciation-front">Your smile <b>♡</b></span><span class="appreciation-back">It can brighten an ordinary moment. 😊</span></button><button class="appreciation-card" type="button"><span class="appreciation-front">Your strength <b>♡</b></span><span class="appreciation-back">I admire the way you keep moving forward. ✨</span></button><button class="appreciation-card" type="button"><span class="appreciation-front">Your honesty <b>♡</b></span><span class="appreciation-back">It helps build the trust I value. 🤍</span></button><button class="appreciation-card" type="button"><span class="appreciation-front">Your thoughtful heart <b>♡</b></span><span class="appreciation-back">The little things you notice never go unseen. 💌</span></button><button class="appreciation-card" type="button"><span class="appreciation-front">Simply being you <b>♡</b></span><span class="appreciation-back">You do not have to be anyone else to be appreciated. 💗</span></button></div>`
    }
  ];

  // Add feature panels immediately before the closing screen.
  if (main && finalSection && !$('#feature-compliments')) {
    const fragment = document.createDocumentFragment();
    featureMarkup.forEach((feature) => {
      const panel = document.createElement('section');
      panel.className = 'section extra-feature-section';
      panel.id = feature.id;
      panel.setAttribute('aria-labelledby', `${feature.id}-title`);
      panel.innerHTML = `
        <div class="section-heading">
          <p class="eyebrow">${feature.eyebrow}</p>
          <h2 id="${feature.id}-title">${feature.title}</h2>
          <p class="section-intro">${feature.intro}</p>
        </div>
        ${feature.body}
      `;
      fragment.appendChild(panel);
    });
    finalSection.before(fragment);
  }

  const coreStepDefinitions = [
    { id: 'home', label: 'Welcome', short: 'A little beginning' },
    { id: 'letter', label: 'My letter', short: 'From my heart' },
    { id: 'promises', label: 'My promises', short: 'Words to live by' },
    { id: 'gallery', label: 'Our memories', short: 'Little moments' },
    { id: 'little-things', label: 'Little notes', short: 'For every kind of day' }
  ];
  const steps = [
    ...coreStepDefinitions,
    ...featureMarkup.map(({ id, label, short }) => ({ id, label, short })),
    { id: 'final', label: 'The final surprise', short: 'One last thing' }
  ].map((definition) => ({ ...definition, element: document.getElementById(definition.id) }))
   .filter((step) => step.element);

  const header = $('.site-header');
  let activeStep = 0;
  let goToStep = () => {};

  const extraStyles = `
    body.wizard-mode { min-height: 100vh; }
    .wizard-mode .site-header { width:min(1180px,calc(100% - 48px));height:78px;gap:22px;position:sticky;top:0;z-index:30; }
    .wizard-mode .site-nav,.wizard-mode .menu-toggle,.wizard-mode .header-heart { display:none !important; }
    .wizard-progress { flex:0 1 380px;min-width:125px;margin-left:auto;display:flex;flex-direction:column;gap:7px; }
    .wizard-progress-top { display:flex;align-items:center;justify-content:space-between;gap:12px;color:#846d7e;font-size:.68rem;font-weight:750;letter-spacing:.08em; }
    .wizard-progress-top strong { color:#a64e6c;font-size:.7rem;white-space:nowrap; }
    .wizard-progress-track { display:grid;grid-template-columns:repeat(${steps.length},1fr);gap:4px; }
    .wizard-progress-track span { height:4px;border-radius:20px;background:#eadde4;transition:background .25s ease,transform .25s ease; }
    .wizard-progress-track span.done { background:linear-gradient(90deg,#d98ca3,#a94e70); }
    .wizard-progress-track span.current { transform:scaleY(1.7); }
    .wizard-mode main { min-height:calc(100svh - 78px); }
    .wizard-mode .wizard-panel[hidden] { display:none !important; }
    .wizard-mode .wizard-panel:not([hidden]) { animation:wizardFadeIn .38s ease both; }
    .wizard-mode .hero.wizard-panel:not([hidden]) { display:grid !important;width:min(1120px,calc(100% - 56px));min-height:calc(100svh - 112px);padding:35px 0 55px;margin:0 auto; }
    .wizard-mode .section.wizard-panel:not([hidden]) { display:flex !important;flex-direction:column;justify-content:center;width:min(1050px,calc(100% - 56px));min-height:calc(100svh - 112px);padding:30px 0 34px;margin:0 auto; }
    .wizard-mode .final-section.wizard-panel:not([hidden]) { display:grid !important;min-height:calc(100svh - 78px);padding:48px 24px 35px; }
    .wizard-mode .site-footer,.wizard-mode .quiet-link,.wizard-mode .scroll-cue { display:none !important; }
    .wizard-mode .hero-actions { gap:12px; }
    .wizard-actions { width:min(820px,100%);display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px auto 0;padding-top:15px;border-top:1px solid rgba(130,91,116,.13); }
    .wizard-actions button { min-height:46px;padding:0 19px;border:1px solid #ead3dc;border-radius:999px;background:rgba(255,255,255,.82);color:#806579;font-size:.78rem;font-weight:800;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease,background .2s ease; }
    .wizard-actions button:hover { transform:translateY(-2px);box-shadow:0 8px 20px rgba(110,65,91,.11); }
    .wizard-actions .wizard-next,.wizard-actions .wizard-restart { color:#fff;border-color:transparent;background:linear-gradient(115deg,#c65c79,#a84e76);box-shadow:0 9px 22px rgba(177,75,108,.2); }
    .wizard-actions .wizard-next span { margin-left:8px;font-size:1rem; }
    .wizard-actions .wizard-back[hidden] { visibility:hidden;display:block; }
    .final-inner .wizard-actions { justify-content:center;border-top-color:rgba(255,255,255,.2); }
    .final-inner .wizard-actions .wizard-back { color:#f8e8ee;border-color:rgba(255,255,255,.3);background:rgba(255,255,255,.08); }
    .final-inner .wizard-actions .wizard-restart { color:#744a65;background:#fff7f6; }
    .wizard-mode .section-heading { margin-bottom:20px; }
    .wizard-mode .gallery-grid { max-height:440px; }
    .extra-feature-section { align-items:center; }
    .extra-card { width:min(690px,100%);margin:0 auto;padding:clamp(22px,4vw,38px);border:1px solid rgba(190,133,157,.22);border-radius:26px;background:rgba(255,255,255,.78);box-shadow:0 18px 50px rgba(119,70,96,.09);text-align:center; }
    .extra-symbol { font-size:2.5rem;margin-bottom:10px; }
    .extra-output { max-width:560px;margin:13px auto 20px;color:#765d70;font-family:Georgia,serif;font-size:clamp(1.06rem,2.5vw,1.35rem);line-height:1.65; }
    .extra-button { min-height:46px;padding:0 22px;border:0;border-radius:999px;background:linear-gradient(115deg,#c65c79,#a84e76);color:white;font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer;box-shadow:0 9px 22px rgba(177,75,108,.17);transition:transform .2s ease,box-shadow .2s ease; }
    .extra-button:hover { transform:translateY(-2px);box-shadow:0 12px 24px rgba(177,75,108,.22); }
    .extra-secondary { border:1px solid #ead3dc;background:#fff8fa;color:#95647b;box-shadow:none; }
    .quiz-meta,.future-count { margin:0 0 12px;color:#a15d78;font-size:.72rem;font-weight:800;letter-spacing:.12em; }
    .quiz-card h3 { margin:8px 0 18px;color:#634c60;font-family:Georgia,serif;font-size:clamp(1.2rem,3vw,1.65rem); }
    .quiz-options,.mood-options,.future-options { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:570px;margin:0 auto; }
    .quiz-options button,.mood-options button,.future-options button { min-height:48px;padding:11px 14px;border:1px solid #ecdce3;border-radius:14px;background:#fffafb;color:#765d70;font-family:inherit;font-size:.83rem;font-weight:600;cursor:pointer;transition:border .2s,background .2s,transform .2s; }
    .quiz-options button:hover,.mood-options button:hover,.future-options button:hover { transform:translateY(-2px);border-color:#d69aae; }
    .quiz-options button.selected,.mood-options button.selected,.future-options button.selected { background:#fbeaf0;border-color:#c66d8a;color:#904a67; }
    .quiz-options button:disabled { cursor:default;opacity:.8; }
    .quiz-card .extra-button + .extra-button { margin-left:8px; }
    .jar-illustration { position:relative;width:120px;height:120px;display:grid;place-items:center;margin:0 auto 8px;border-radius:32px;background:#fff0f4;font-size:4rem; }
    .jar-illustration span { position:absolute;top:38px;left:48px;color:#c76889;font-size:1.45rem; }
    .date-orbit { display:grid;place-items:center;width:102px;height:102px;margin:0 auto 10px;border:1px dashed #e4b9c9;border-radius:50%;background:#fff4f6;font-size:3rem; }
    .game-stats { display:flex;justify-content:center;gap:26px;color:#9b7185;font-size:.7rem;font-weight:800;letter-spacing:.1em; }
    .game-stats strong { display:block;margin-top:4px;color:#a64e6c;font-size:1.2rem; }
    .heart-playfield { position:relative;display:grid;place-items:center;height:200px;margin:15px 0 18px;overflow:hidden;border:1px dashed #e8cbd6;border-radius:18px;background:radial-gradient(circle at 50% 45%,#fff 0,#fff6f8 72%); }
    .heart-playfield p { padding:16px;color:#896d7e;font-family:Georgia,serif; }
    .catch-heart { position:absolute;width:48px;height:48px;border:0;border-radius:50%;background:#f9dce6;color:#c24e77;font-size:1.7rem;cursor:pointer;box-shadow:0 5px 15px rgba(181,74,109,.16); }
    .game-result { min-height:1.4em;color:#a15d78;font-weight:700; }
    .reel-frame { display:grid;place-items:center;min-height:260px;padding:10px;border-radius:18px;background:#fff4f7; }
    .reel-frame img { display:block;max-width:100%;width:auto;height:auto;max-height:330px;object-fit:contain;border-radius:12px; }
    .reel-caption { min-height:1.4em;color:#765d70;font-family:Georgia,serif;font-size:1.05rem; }
    .reel-controls { display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap; }
    .reel-controls span { color:#99768a;font-size:.78rem;font-weight:800; }
    .secret-card label { display:block;margin-bottom:10px;color:#765d70;font-weight:700; }
    .secret-form { display:flex;justify-content:center;gap:9px;flex-wrap:wrap; }
    .secret-form input { min-height:46px;width:min(290px,100%);padding:0 15px;border:1px solid #e8ced8;border-radius:999px;background:#fff;color:#765d70;font:inherit;outline-offset:3px; }
    .appreciation-grid { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;width:min(850px,100%);margin:0 auto; }
    .appreciation-card { min-height:138px;position:relative;padding:18px;border:1px solid #ecd9e2;border-radius:19px;background:#fff9fb;color:#805f74;font-family:inherit;font-size:.9rem;font-weight:600;cursor:pointer;box-shadow:0 9px 22px rgba(119,70,96,.06);transition:transform .2s ease,background .2s ease; }
    .appreciation-card:hover { transform:translateY(-3px); }
    .appreciation-card b { display:block;margin-top:9px;color:#c46c8b;font-size:1.25rem; }
    .appreciation-back { display:none;color:#815b70;font-family:Georgia,serif;font-size:1rem;line-height:1.5; }
    .appreciation-card.revealed { background:#fcecf2;border-color:#d9a2b5; }
    .appreciation-card.revealed .appreciation-front { display:none; }
    .appreciation-card.revealed .appreciation-back { display:block; }
    @keyframes wizardFadeIn { from { opacity:0;transform:translateY(10px); } to { opacity:1;transform:translateY(0); } }
    @media (max-width:650px) {
      .wizard-mode .site-header { width:calc(100% - 34px);height:68px; }
      .wizard-progress { flex:0 1 210px;gap:5px; }
      .wizard-progress-top { font-size:.57rem;letter-spacing:.03em; }
      .wizard-progress-top strong { font-size:.6rem; }
      .wizard-progress-track { gap:2px; }
      .wizard-progress-track span { height:3px; }
      .wizard-mode main { min-height:calc(100svh - 68px); }
      .wizard-mode .hero.wizard-panel:not([hidden]) { display:flex !important;flex-direction:column;align-items:flex-start;width:calc(100% - 36px);min-height:calc(100svh - 85px);padding:38px 0 28px; }
      .wizard-mode .hero-art { align-self:center;margin-top:0; }
      .wizard-mode .section.wizard-panel:not([hidden]) { width:calc(100% - 36px);min-height:calc(100svh - 85px);padding:28px 0 26px; }
      .wizard-mode .final-section.wizard-panel:not([hidden]) { min-height:calc(100svh - 68px);padding:38px 17px 27px; }
      .wizard-actions { margin-top:18px;padding-top:12px; }
      .wizard-actions button { min-height:43px;padding:0 12px;font-size:.7rem; }
      .wizard-mode .gallery-grid { max-height:none; }
      .extra-card { padding:21px 16px;border-radius:20px; }
      .quiz-options,.mood-options,.future-options { grid-template-columns:1fr; }
      .appreciation-grid { grid-template-columns:repeat(2,minmax(0,1fr));gap:9px; }
      .appreciation-card { min-height:126px;padding:13px;font-size:.8rem; }
      .reel-frame { min-height:210px; }
      .reel-frame img { max-height:260px; }
      .reel-controls { gap:7px; }
      .reel-controls .extra-button { padding-inline:13px; }
    }
    @media (max-width:380px) {
      .wizard-mode .site-header { width:calc(100% - 26px); }
      .wizard-progress { flex-basis:170px; }
      .wizard-progress-top { font-size:.51rem; }
      .wizard-actions button { padding-inline:10px;font-size:.65rem; }
    }
    @media (prefers-reduced-motion:reduce) { .wizard-mode .wizard-panel:not([hidden]) { animation:none !important; } }
  `;

  if (steps.length > 1 && main) {
    document.body.classList.add('wizard-mode');
    const style = document.createElement('style');
    style.id = 'marion-extra-feature-styles';
    style.textContent = extraStyles;
    document.head.appendChild(style);

    // Convert every original section and all ten added activities into a screen.
    steps.forEach((step, index) => {
      const panel = step.element;
      panel.classList.add('wizard-panel');
      panel.setAttribute('aria-label', `Step ${index + 1}: ${step.label}`);
      const controls = document.createElement('div');
      controls.className = 'wizard-actions';
      controls.setAttribute('aria-label', 'Journey navigation');
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'wizard-back';
      back.textContent = '← Back';
      back.hidden = index === 0;
      back.addEventListener('click', () => goToStep(index - 1));
      const next = document.createElement('button');
      next.type = 'button';
      next.className = index === steps.length - 1 ? 'wizard-restart' : 'wizard-next';
      if (index === steps.length - 1) {
        next.textContent = 'Experience it again ♡';
        next.addEventListener('click', () => goToStep(0));
      } else {
        next.innerHTML = `${index === 0 ? 'Begin your letter 💌' : 'Continue <span>→</span>'}`;
        next.addEventListener('click', () => goToStep(index + 1));
      }
      controls.append(back, next);
      if (step.id === 'home') {
        const actions = $('.hero-actions', panel);
        if (actions) actions.insertAdjacentElement('afterend', controls);
        else panel.appendChild(controls);
      } else if (step.id === 'final') {
        ($('.final-inner', panel) || panel).appendChild(controls);
      } else {
        panel.appendChild(controls);
      }
    });

    // Header progress indicator.
    if (header) {
      const progress = document.createElement('div');
      progress.className = 'wizard-progress';
      progress.innerHTML = `
        <div class="wizard-progress-top"><span class="wizard-step-label" aria-live="polite">A little beginning</span><strong class="wizard-step-count">01 / ${String(steps.length).padStart(2, '0')}</strong></div>
        <div class="wizard-progress-track" aria-hidden="true">${steps.map(() => '<span></span>').join('')}</div>`;
      const brand = $('.brand', header);
      if (brand) brand.insertAdjacentElement('afterend', progress);
      else header.appendChild(progress);
      if (brand) brand.addEventListener('click', (event) => { event.preventDefault(); goToStep(0); });
    }

    const stepIndexById = new Map(steps.map((step, index) => [step.id, index]));
    $$('a[href^="#"]').forEach((link) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!stepIndexById.has(targetId)) return;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        goToStep(stepIndexById.get(targetId));
        if (menuToggle && siteNav) {
          menuToggle.setAttribute('aria-expanded', 'false');
          siteNav.classList.remove('open');
        }
      });
    });

    goToStep = (index) => {
      const safeIndex = Math.max(0, Math.min(index, steps.length - 1));
      activeStep = safeIndex;
      steps.forEach((step, stepIndex) => {
        const isActive = stepIndex === safeIndex;
        step.element.hidden = !isActive;
        step.element.setAttribute('aria-hidden', String(!isActive));
        step.element.inert = !isActive;
      });
      const count = $('.wizard-step-count');
      const label = $('.wizard-step-label');
      if (count) count.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
      if (label) label.textContent = steps[safeIndex].short;
      $$('.wizard-progress-track span').forEach((bar, barIndex) => {
        bar.classList.toggle('done', barIndex <= safeIndex);
        bar.classList.toggle('current', barIndex === safeIndex);
      });
      try { history.replaceState(null, '', `${location.pathname}${location.search}#${steps[safeIndex].id}`); } catch (_error) { /* no-op */ }
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    goToStep(0);
  }

  // Mobile navigation remains available if JavaScript cannot initialise the journey.
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      siteNav.classList.toggle('open', !isOpen);
    });
    $$('a', siteNav).forEach((link) => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      siteNav.classList.remove('open');
    }));
  }

  // Existing letter reveal.
  const letterReveal = $('#letterReveal');
  const hiddenNote = $('#hiddenNote');
  if (letterReveal && hiddenNote) {
    letterReveal.addEventListener('click', () => {
      const reveal = hiddenNote.hidden;
      hiddenNote.hidden = !reveal;
      letterReveal.innerHTML = reveal ? 'Keep this little reminder close <span>♡</span>' : 'There is one more thing… <span>✧</span>';
      if (reveal) showToast('A little reminder, just for you 💗');
    });
  }

  // Existing personal notes section.
  const littleNotes = {
    hard: 'Marion, take things one step at a time. You do not have to have everything figured out today. I believe in you, and I hope you give yourself the same patience you give others. I want to stand beside you through the difficult days, too. ❤️',
    miss: 'I hope you feel a little closer to me when you read this. Even when we are busy or apart, you are in my thoughts. I look forward to our next conversation, laugh, and every moment we get to share. I am grateful that you welcomed me into your life. 💗',
    smile: 'Here is your reminder to smile: you are thoughtful, valuable, and worthy of beautiful things. I am grateful our paths crossed, Marion. I hope today brings you a reason to smile, and I hope I get to be one of them. 😊🌷'
  };
  const noteChoices = $$('.note-choice');
  const littleNoteDisplay = $('#littleNoteDisplay');
  noteChoices.forEach((button) => button.addEventListener('click', () => {
    noteChoices.forEach((choice) => choice.classList.toggle('active', choice === button));
    const paragraph = littleNoteDisplay && $('p', littleNoteDisplay);
    if (paragraph && littleNotes[button.dataset.note]) paragraph.textContent = littleNotes[button.dataset.note];
  }));

  // Existing photo gallery: opens whichever photo is already in the gallery markup.
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  if (lightbox && lightboxImage && lightboxCaption) {
    $$('.memory-card').forEach((card) => card.addEventListener('click', () => {
      const image = $('img', card);
      if (!image) return;
      lightboxImage.src = image.currentSrc || image.src || card.dataset.lightbox || '';
      lightboxImage.alt = image.alt || 'A favourite memory';
      lightboxCaption.textContent = card.dataset.caption || '';
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
    }));
    const lightboxClose = $('#lightboxClose');
    if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  }

  // Feature 1: random compliments.
  const compliments = [
    'Marion, your presence brings a lovely warmth to the little moments. 🌷',
    'I admire the person you are and the person you are becoming. 💗',
    'You deserve patience, respect, honesty and reasons to smile. ✨',
    'Your smile is one of those simple things that can brighten a day. 😊',
    'I appreciate your time, your kindness and the trust you share with me. 💌',
    'You do not need to be perfect to be wonderful. You are appreciated as you are. 🌹',
    'There is something special about the way you make ordinary conversations memorable. 💞'
  ];
  $('#complimentButton')?.addEventListener('click', () => {
    const output = $('#complimentOutput');
    if (output) output.textContent = compliments[Math.floor(Math.random() * compliments.length)];
  });

  // Feature 2: a short, positive quiz.
  const quizQuestions = [
    { q: 'What helps a relationship grow stronger?', a: ['Trust, honesty and kindness 💞', 'Expecting each other to read minds 🤭', 'Never making time to talk 📵'], correct: 0, feedback: 'Exactly. Trust and kindness are built through everyday actions. 💗' },
    { q: 'When one of us has a difficult day, what is a good place to start?', a: ['Listen and ask what support would help 🤝', 'Dismiss the feeling', 'Turn it into a competition'], correct: 0, feedback: 'Yes. Listening, patience and teamwork can make a real difference. 🌷' },
    { q: 'What makes a promise meaningful?', a: ['Saying it once', 'Showing it consistently through actions ❤️', 'Making it sound impressive'], correct: 1, feedback: 'That is the one. The best promises are the ones we keep practising. ✨' }
  ];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  function renderQuiz() {
    const question = quizQuestions[quizIndex];
    const meta = $('#quizMeta');
    const title = $('#quizQuestion');
    const options = $('#quizOptions');
    const feedback = $('#quizFeedback');
    const next = $('#quizNext');
    const again = $('#quizAgain');
    if (!question || !options) return;
    if (meta) meta.textContent = `QUESTION ${quizIndex + 1} OF ${quizQuestions.length}`;
    if (title) title.textContent = question.q;
    options.innerHTML = '';
    question.a.forEach((answer, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = answer;
      button.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const isCorrect = index === question.correct;
        if (isCorrect) quizScore += 1;
        button.classList.add('selected');
        $$('#quizOptions button').forEach((item) => { item.disabled = true; });
        if (feedback) feedback.textContent = question.feedback;
        if (next) next.hidden = quizIndex === quizQuestions.length - 1;
        if (again) again.hidden = quizIndex !== quizQuestions.length - 1;
        if (quizIndex === quizQuestions.length - 1 && feedback) {
          feedback.textContent = `${question.feedback} You got ${quizScore} out of ${quizQuestions.length}. Thanks for playing, Marion! 💗`;
        }
      });
      options.appendChild(button);
    });
    quizAnswered = false;
    if (feedback) feedback.textContent = 'Choose the answer that feels right.';
    if (next) next.hidden = true;
    if (again) again.hidden = true;
  }
  $('#quizNext')?.addEventListener('click', () => { quizIndex = Math.min(quizIndex + 1, quizQuestions.length - 1); renderQuiz(); });
  $('#quizAgain')?.addEventListener('click', () => { quizIndex = 0; quizScore = 0; renderQuiz(); });
  renderQuiz();

  // Feature 3: a small jar of gentle notes.
  const jarNotes = [
    'Thank you for making room for me in your life. I value that gift more than you know. 💗',
    'Even on a busy day, I hope you find a moment to rest and remember that you are appreciated. 🌷',
    'I want to celebrate your wins, encourage your dreams and listen when things feel difficult. 🤍',
    'You are not expected to have every answer. We can learn, communicate and grow one day at a time. 🌱',
    'A little reminder: your feelings matter, your voice matters, and you deserve to be heard. 💌',
    'May today bring you a small reason to smile. Sending warm thoughts your way, Marion. 😊'
  ];
  $('#jarButton')?.addEventListener('click', () => {
    const output = $('#jarNote');
    if (!output) return;
    let note = jarNotes[Math.floor(Math.random() * jarNotes.length)];
    if (jarNotes.length > 1 && output.dataset.lastNote === note) note = jarNotes[(jarNotes.indexOf(note) + 1) % jarNotes.length];
    output.dataset.lastNote = note;
    output.textContent = note;
  });

  // Feature 4: date idea spinner.
  const dateIdeas = [
    'A relaxed walk together, with time to talk and laugh. 🚶‍♀️💗',
    'A cosy movie evening with favourite snacks. 🍿',
    'Make a shared playlist and listen to each other’s song choices. 🎶',
    'Try making a simple meal or snack together. 🍓',
    'A sunset moment or a quiet outdoor break. 🌅',
    'Play a board game, cards or a friendly little quiz. 🎲',
    'Plan a mini photo walk and capture ordinary beautiful details. 📸',
    'Have a no-rush conversation and share three things you are grateful for. 💌'
  ];
  $('#dateButton')?.addEventListener('click', () => {
    const output = $('#dateIdea');
    if (!output) return;
    let idea = dateIdeas[Math.floor(Math.random() * dateIdeas.length)];
    if (dateIdeas.length > 1 && output.dataset.lastIdea === idea) idea = dateIdeas[(dateIdeas.indexOf(idea) + 1) % dateIdeas.length];
    output.dataset.lastIdea = idea;
    output.textContent = idea;
  });

  // Feature 5: short heart-catching game. No data is uploaded or stored.
  const playfield = $('#heartPlayfield');
  const catchHeart = $('#catchHeart');
  const gameStart = $('#gameStart');
  let gameTimer = null;
  let gameRunning = false;
  let gameScore = 0;
  let timeLeft = 15;
  function moveCatchHeart() {
    if (!playfield || !catchHeart) return;
    const maxX = Math.max(0, playfield.clientWidth - 52);
    const maxY = Math.max(0, playfield.clientHeight - 52);
    catchHeart.style.left = `${Math.floor(Math.random() * (maxX + 1))}px`;
    catchHeart.style.top = `${Math.floor(Math.random() * (maxY + 1))}px`;
  }
  function finishHeartGame() {
    gameRunning = false;
    if (gameTimer) window.clearInterval(gameTimer);
    gameTimer = null;
    if (catchHeart) catchHeart.hidden = true;
    if (gameStart) { gameStart.disabled = false; gameStart.textContent = 'Play again ↻'; }
    const result = $('#gameResult');
    if (result) result.textContent = `Lovely catching, Marion! You collected ${gameScore} ${gameScore === 1 ? 'heart' : 'hearts'}. 💗`;
    const message = $('#gameMessage');
    if (message) message.textContent = 'Every heart is a little reminder that you are appreciated. 🌷';
  }
  gameStart?.addEventListener('click', () => {
    if (gameRunning) return;
    gameRunning = true;
    gameScore = 0;
    timeLeft = 15;
    if ($('#gameScore')) $('#gameScore').textContent = '0';
    if ($('#gameTime')) $('#gameTime').textContent = '15';
    if ($('#gameResult')) $('#gameResult').textContent = '';
    if ($('#gameMessage')) $('#gameMessage').textContent = 'Catch as many as you can!';
    gameStart.disabled = true;
    gameStart.textContent = 'Game in progress…';
    if (catchHeart) catchHeart.hidden = false;
    moveCatchHeart();
    gameTimer = window.setInterval(() => {
      timeLeft -= 1;
      if ($('#gameTime')) $('#gameTime').textContent = String(timeLeft);
      if (timeLeft <= 0) finishHeartGame();
    }, 1000);
  });
  catchHeart?.addEventListener('click', () => {
    if (!gameRunning) return;
    gameScore += 1;
    if ($('#gameScore')) $('#gameScore').textContent = String(gameScore);
    moveCatchHeart();
  });

  // Feature 6: slideshow reuses the exact images already present in the gallery.
  const reelItems = $$('.memory-card').map((card) => {
    const image = $('img', card);
    const source = image?.currentSrc || image?.getAttribute('src') || card.dataset.lightbox || '';
    return source ? { src: source, alt: image?.alt || 'A memory with Marion', caption: card.dataset.caption || $('strong', card)?.textContent || 'A moment worth remembering ♡' } : null;
  }).filter(Boolean);
  let reelIndex = 0;
  function renderReel() {
    const image = $('#reelImage');
    const caption = $('#reelCaption');
    const count = $('#reelCount');
    const empty = $('#reelEmpty');
    if (!reelItems.length) {
      if (image) image.hidden = true;
      if (empty) empty.hidden = false;
      if (count) count.textContent = '0 / 0';
      if (caption) caption.textContent = '';
      return;
    }
    const item = reelItems[reelIndex];
    if (image) { image.hidden = false; image.src = item.src; image.alt = item.alt; }
    if (empty) empty.hidden = true;
    if (caption) caption.textContent = item.caption;
    if (count) count.textContent = `${reelIndex + 1} / ${reelItems.length}`;
  }
  $('#reelPrevious')?.addEventListener('click', () => { if (reelItems.length) { reelIndex = (reelIndex - 1 + reelItems.length) % reelItems.length; renderReel(); } });
  $('#reelNext')?.addEventListener('click', () => { if (reelItems.length) { reelIndex = (reelIndex + 1) % reelItems.length; renderReel(); } });
  renderReel();

  // Feature 7: mood check-in with supportive, non-judgmental messages.
  const moodMessages = {
    happy: 'I hope you enjoy this good moment fully, Marion. Your happiness matters, and I am glad you have something to smile about. 😊💗',
    tired: 'Please give yourself permission to rest when you can. You do not have to do everything at once. I am cheering you on. 🌙',
    stressed: 'Take one thing at a time. I am ready to listen, and we can think through what is next together if that would help. 🤝',
    excited: 'I love seeing you look forward to something. Tell me all about it when you are ready! ✨',
    quiet: 'You do not have to force a conversation or pretend to feel differently. I respect your space, and I am here when you feel like talking. 🌷'
  };
  $$('#moodOptions button').forEach((button) => button.addEventListener('click', () => {
    $$('#moodOptions button').forEach((choice) => choice.classList.toggle('selected', choice === button));
    const message = $('#moodMessage');
    if (message) message.textContent = moodMessages[button.dataset.mood] || 'You deserve kindness today. 💗';
  }));

  // Feature 8: playful word-lock (not a security or privacy feature).
  function unlockSecret() {
    const input = $('#secretCode');
    const output = $('#secretMessage');
    if (!input || !output) return;
    if (input.value.trim().toLocaleLowerCase() === 'marion') {
      output.textContent = 'Unlocked! Marion, thank you for letting me be part of your life. I will keep working to show you respect, honesty, loyalty and care through my actions. You are appreciated. 💗🌹';
      showToast('A little secret unlocked ♡');
    } else {
      output.textContent = 'Not quite, lovely. Here is a hint: it is the name written on this little website. 🌷';
    }
  }
  $('#secretUnlock')?.addEventListener('click', unlockSecret);
  $('#secretCode')?.addEventListener('keydown', (event) => { if (event.key === 'Enter') unlockSecret(); });

  // Feature 9: choose up to three hopes for the future.
  const chosenWishes = new Set();
  const wishButtons = $$('#futureOptions button');
  function updateWishCount() {
    const counter = $('#futureCount');
    if (counter) counter.textContent = `${chosenWishes.size} of 3 wishes selected`;
  }
  wishButtons.forEach((button) => button.addEventListener('click', () => {
    const wish = button.dataset.wish;
    if (chosenWishes.has(wish)) {
      chosenWishes.delete(wish);
      button.classList.remove('selected');
    } else if (chosenWishes.size < 3) {
      chosenWishes.add(wish);
      button.classList.add('selected');
    } else {
      showToast('Choose up to three wishes at a time 💗');
    }
    updateWishCount();
  }));
  $('#futureBuild')?.addEventListener('click', () => {
    const output = $('#futureMessage');
    if (!output) return;
    if (!chosenWishes.size) {
      output.textContent = 'Choose at least one wish first. Every little step counts. 🌱';
      return;
    }
    output.textContent = `Our little wish list: ${[...chosenWishes].join(' • ')}. We can work towards these with patience, teamwork and care. 💞`;
  });

  // Feature 10: flip-to-reveal appreciation cards.
  $$('.appreciation-card').forEach((card) => card.addEventListener('click', () => {
    const isRevealed = card.classList.toggle('revealed');
    card.setAttribute('aria-pressed', String(isRevealed));
  }));

  // Existing final button and shared heart animation.
  function createHeartBurst(count) {
    const container = $('#floatingHearts');
    if (!container) return;
    const symbols = ['♡', '♥', '❤', '✧'];
    for (let index = 0; index < count; index += 1) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = symbols[index % symbols.length];
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${14 + Math.random() * 22}px`;
      heart.style.animationDelay = `${Math.random() * 0.7}s`;
      heart.style.animationDuration = `${2.3 + Math.random() * 1.4}s`;
      container.appendChild(heart);
      window.setTimeout(() => heart.remove(), 4200);
    }
  }
  $('#heartButton')?.addEventListener('click', () => {
    createHeartBurst(22);
    const response = $('#heartResponse');
    if (response) response.textContent = 'A little love sent your way, Marion. Thank you for being part of this story. 💗';
    showToast('Sending you all the warm thoughts ♡');
  });

  // Decorative floating hearts. This runs locally in the visitor's browser only.
  if (!reduceMotion) {
    window.setInterval(() => {
      if (document.visibilityState !== 'visible' || Math.random() > 0.48) return;
      const container = $('#floatingHearts');
      if (!container) return;
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = Math.random() > 0.5 ? '♡' : '✧';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${10 + Math.random() * 9}px`;
      heart.style.opacity = '.4';
      heart.style.animationDuration = '5s';
      container.appendChild(heart);
      window.setTimeout(() => heart.remove(), 5100);
    }, 1700);
  }
})();
