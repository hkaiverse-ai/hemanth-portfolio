// Five-layer architecture explorer. One layer open at a time; arrow keys move
// between layers; the detail panel is announced politely.
(function () {
  var root = document.querySelector('[data-layers]');
  if (!root) return;
  var LAYERS = [
    { t: 'Business intent', p: 'Every agent starts with a real problem and someone who owns it.',
      i: ['Find the manual work worth automating, with the business team', 'Name the owner and the person who approves risky steps', 'Agree how success is measured before building'] },
    { t: 'Guardrails', p: 'Decide who and what the agent can touch before it exists.',
      i: ['Sign-in through the identity provider; no stored secrets', 'Consent before an AI reads anyone\u2019s work', 'Agents reach data only through approved tools on an MCP gateway', 'A person approves anything that contacts people, spends money or certifies'] },
    { t: 'Orchestration', p: 'Agents plan and draft. Deterministic rules decide.',
      i: ['One shared orchestrator instead of one per team', 'Versioned prompts and grounding checks', 'Evaluation suites must pass before a change ships', 'AI output is labelled as AI output'] },
    { t: 'Models and data', p: 'Pick the model and the region on purpose.',
      i: ['Model deployments chosen per task and cost', 'Search and retrieval over approved documents', 'Data services reached through private endpoints', 'Sensitive data kept in the region it belongs to'] },
    { t: 'Platform and reliability', p: 'Run it like any production service.',
      i: ['Container platform, one image built once and promoted', 'Alerts that open incidents, and runbooks for known faults', 'Token budgets, cost caps and a kill switch per agent', 'Rollback to the last good release'] }
  ];
  var buttons = Array.prototype.slice.call(root.querySelectorAll('button.layer'));
  var panel = root.querySelector('#layer-panel');

  function show(idx, focus) {
    buttons.forEach(function (b, n) { b.setAttribute('aria-expanded', n === idx ? 'true' : 'false'); });
    var L = LAYERS[idx];
    panel.innerHTML = '';
    var m = document.createElement('div'); m.className = 'mono'; m.textContent = 'Layer ' + (idx + 1) + ' of 5';
    var h = document.createElement('h3'); h.id = 'layer-title'; h.textContent = L.t;
    var p = document.createElement('p'); p.textContent = L.p;
    var ul = document.createElement('ul');
    L.i.forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
    panel.append(m, h, p, ul);
    if (focus) buttons[idx].focus();
  }

  buttons.forEach(function (b, n) {
    b.addEventListener('click', function () { show(n, false); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') next = (n + 1) % buttons.length;
      if (k === 'ArrowUp' || k === 'ArrowLeft') next = (n - 1 + buttons.length) % buttons.length;
      if (k === 'Home') next = 0;
      if (k === 'End') next = buttons.length - 1;
      if (next !== null) { e.preventDefault(); show(next, true); }
    });
  });
  show(0, false);
})();
