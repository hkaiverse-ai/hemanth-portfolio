// "Ask about my work": questions are matched to answers Hemanth wrote in advance.
// Nothing is sent to a server or an AI model. Voice uses the browser's own speech
// features where they exist; typing and written answers always work.
(function () {
  var root = document.querySelector('[data-ask]');
  if (!root) return;

  var ANSWERS = [
    { k: ['at&t', 'att', 'current', 'job', 'now', 'today', 'agent hub', 'contract'],
      a: 'At AT&T, as a client contractor through Tekinvaderz, I work with business teams to find slow manual work and build the AI agents that replace it, such as contract cost analysis and supplier equipment recovery. I also run the Azure platform those agents run on.' },
    { k: ['kubernetes', 'k8s', 'cluster', 'upgrade', 'aks', 'eks', 'gke', 'p&g', 'procter'],
      a: 'At P&G I upgraded clusters by hand from Kubernetes 1.14 to 1.25. Check the add-ons, move the control plane up one minor version, add a node pool on the new version, drain the old nodes, wait for health checks, then remove the old pool. Then I wrote PowerShell runbooks that run the same order.' },
    { k: ['gpu', 'nvidia', 'mig', 'time-slicing', 'cuda', 'training', 'inference'],
      a: 'I set up NVIDIA GPU node pools in Kubernetes for machine learning training and inference. I used MIG where teams needed isolation, and time-slicing for lighter work that could share a GPU.' },
    { k: ['safe', 'secure', 'security', 'ship', 'release', 'deploy', 'oidc', 'secret', 'private'],
      a: 'I ship AI like any production service. One image is built once and scanned. Pipelines sign in with short-lived tokens instead of stored secrets. Data stays behind private endpoints. Model and prompt changes must pass evaluations, and every agent has alerts, a budget and a kill switch.' },
    { k: ['hkaiverse', 'personalized education', 'ai education', 'learner', 'student', 'personalized', 'mentor'],
      a: 'HKAIVERSE is a personalized AI education platform. I am the freelance architect, and I delivered it with the Leanova OpEx Solutions team. Each learner gets practice, AI feedback and a next step. The AI teaches; a named person decides anything that counts as a credential.' },
    { k: ['leanova', 'opex', 'lean', 'consulting', 'receptionist'],
      a: 'Leanova OpEx Solutions is a Lean consulting and automation firm. I lead business and operations for its AI work, including an AI receptionist and Azure agent pilots, and I worked with the team to deliver HKAIVERSE.' },
    { k: ['voice', 'interview', 'screen', 'campus', 'college', 'hiring'],
      a: 'We used voice interview agents to screen about 300 students from two colleges in three to four hours.' },
    { k: ['mcp', 'gateway', 'governance', 'guardrail', 'approval', 'audit'],
      a: 'Agents only reach data through approved tools on an MCP gateway, with an audit trail. A person approves anything that contacts people, spends money or certifies someone.' },
    { k: ['role', 'looking', 'hire', 'hiring for', 'open to', 'relocat', 'position'],
      a: 'I am looking for AI platform, site reliability, forward deployed engineering and solutions architect roles. I am in Florida and open to relocating.' },
    { k: ['cert', 'education', 'degree', 'cka', 'azure cert', 'master'],
      a: 'I have a master\u2019s in industrial engineering from the University of South Florida, and I hold the CKA, AZ-305, AI-102 and DP-100 certifications and a Six Sigma Green Belt.' },
    { k: ['contact', 'email', 'reach', 'linkedin', 'talk'],
      a: 'The best way to reach me is hemanthkyadav07@gmail.com, or through LinkedIn.' }
  ];
  var FALLBACK = 'I don\u2019t have a written answer for that yet. Please email me at hemanthkyadav07@gmail.com and I\u2019ll reply myself.';

  var form = root.querySelector('[data-ask-form]');
  var input = root.querySelector('#ask-input');
  var out = root.querySelector('[data-answer]');
  var micBtn = root.querySelector('[data-mic]');
  var stopBtn = root.querySelector('[data-stop]');
  var note = root.querySelector('[data-voice-note]');
  var synth = window.speechSynthesis || null;

  function match(q) {
    var s = (q || '').toLowerCase();
    var best = null, score = 0;
    ANSWERS.forEach(function (x) {
      var n = x.k.reduce(function (c, w) { return c + (s.indexOf(w) !== -1 ? w.length : 0); }, 0);
      if (n > score) { score = n; best = x; }
    });
    return best ? best.a : FALLBACK;
  }

  function speak(text) {
    if (!synth) return;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 1;
    synth.speak(u);
  }

  function answer(q) {
    var a = match(q);
    out.innerHTML = '';
    var pq = document.createElement('p'); pq.innerHTML = '<b>You asked:</b> ';
    pq.appendChild(document.createTextNode(q));
    var pa = document.createElement('p'); pa.textContent = a;
    out.append(pq, pa);
    speak(a);
    return a;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (q) answer(q);
  });
  root.querySelectorAll('[data-q]').forEach(function (b) {
    b.addEventListener('click', function () { input.value = b.getAttribute('data-q'); answer(input.value); });
  });
  stopBtn.addEventListener('click', function () { if (synth) synth.cancel(); });

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var notes = [];
  if (!synth) notes.push('Your browser can\u2019t read answers aloud, so they are shown as text.');
  if (SR) {
    micBtn.hidden = false;
    var rec = new SR(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onresult = function (ev) { var t = ev.results[0][0].transcript; input.value = t; answer(t); };
    rec.onend = function () { micBtn.setAttribute('aria-pressed', 'false'); micBtn.textContent = 'Speak'; };
    rec.onerror = function () { note.textContent = 'I couldn\u2019t hear that. You can type your question instead.'; };
    micBtn.addEventListener('click', function () {
      if (micBtn.getAttribute('aria-pressed') === 'true') { rec.stop(); return; }
      if (synth) synth.cancel();
      micBtn.setAttribute('aria-pressed', 'true'); micBtn.textContent = 'Listening\u2026 tap to stop';
      try { rec.start(); } catch (err) { rec.onend(); }
    });
    notes.push('Speaking uses your browser\u2019s own speech recognition, which may send audio to the browser maker. Typing works everywhere.');
  } else {
    notes.push('Voice questions need a browser with speech recognition, such as Chrome. Typing works everywhere.');
  }
  note.textContent = notes.join(' ');

  window.__askMatch = match; // used by the automated tests
})();
