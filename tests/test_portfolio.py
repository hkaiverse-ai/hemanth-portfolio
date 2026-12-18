"""End-to-end checks for the portfolio. Needs: pip install playwright && playwright install chromium, and npm i axe-core. Run from the repo root: python3 tests/test_portfolio.py"""
import functools, http.server, json, os, threading, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QA = os.environ.get('QA_DIR', '/tmp/portfolio-qa'); os.makedirs(QA, exist_ok=True)
AXE = open(os.environ.get('AXE_JS', 'node_modules/axe-core/axe.min.js')).read()

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8770), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:8770'

# Fake speech engines so voice paths can be tested headless: every utterance is
# recorded and "finishes" after 30 ms; recognition returns a fixed transcript.
STUB = """
window.__spoken = [];
const fakeSynth = { speaking:false, cancel(){ this.speaking=false; },
  speak(u){ window.__spoken.push(u.text); setTimeout(()=>{ u.onend && u.onend(); }, 10); },
  getVoices(){ return []; } };
Object.defineProperty(window, 'speechSynthesis', { value: fakeSynth, configurable: true });
window.SpeechSynthesisUtterance = function(t){ this.text=t; };
const FakeRec = function(){ const r=this; r.start=function(){ setTimeout(()=>{ r.onresult && r.onresult({results:[[{transcript:'How do you ship AI safely?'}]]}); r.onend && r.onend(); }, 20); }; r.stop=function(){ r.onend && r.onend(); }; };
Object.defineProperty(window, 'SpeechRecognition', { value: FakeRec, configurable: true });
Object.defineProperty(window, 'webkitSpeechRecognition', { value: FakeRec, configurable: true });
"""
NO_VOICE = "for (const k of ['speechSynthesis','webkitSpeechRecognition','SpeechRecognition']) Object.defineProperty(window, k, {value: undefined, configurable: true});"

results = []
def check(name, cond, detail=''):
    results.append((name, bool(cond), detail))

PAGES = ['index.html', 'present.html', 'case-studies/kubernetes-gpu-fleet-upgrades.html',
         'case-studies/secure-delivery-ai-workloads.html', 'case-studies/hkaiverse-learning-workflow.html']

with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])

    # 1. Accessibility scan, overflow and console errors on every page, desktop and mobile
    for label, vp in [('desktop', {'width': 1280, 'height': 900}), ('mobile', {'width': 390, 'height': 844})]:
        ctx = b.new_context(viewport=vp); pg = ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        for path in PAGES:
            pg.goto(f'{BASE}/{path}'); pg.wait_for_load_state('networkidle')
            pg.add_script_tag(content=AXE)
            v = pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','best-practice']});return r.violations.map(v=>v.id+'('+v.nodes.length+')')}")
            ov = pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            check(f'{label} {path}: axe clean', not v, ', '.join(v))
            check(f'{label} {path}: no sideways scroll', ov <= 0, f'{ov}px')
        check(f'{label}: no JavaScript errors', not errs, '; '.join(errs))
        pg.goto(f'{BASE}/present.html'); pg.wait_for_timeout(500)
        clipped = pg.evaluate("[...document.querySelectorAll('.slide')].filter(s=>s.scrollHeight>s.clientHeight+1).length")
        check(f'{label} present: no slide clipped', clipped == 0, f'{clipped}')
        if label == 'mobile':
            pg.goto(f'{BASE}/present.html#3'); pg.wait_for_timeout(700)
            pg.screenshot(path=f'{QA}/mobile-present.png')
            pg.goto(f'{BASE}/index.html#approach'); pg.wait_for_timeout(300)
            pg.locator('[data-layers]').screenshot(path=f'{QA}/mobile-layers.png')
        else:
            pg.goto(f'{BASE}/present.html#3'); pg.wait_for_timeout(700)
            pg.screenshot(path=f'{QA}/desktop-present-3.png')
            pg.goto(f'{BASE}/index.html'); pg.locator('#approach').scroll_into_view_if_needed(); pg.wait_for_timeout(300)
            pg.locator('[data-layers]').screenshot(path=f'{QA}/desktop-layers.png')
            pg.locator('#ask').screenshot(path=f'{QA}/desktop-ask.png')
        ctx.close()

    # 2. Layer explorer
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}); pg = ctx.new_page()
    pg.goto(f'{BASE}/index.html')
    title = lambda: pg.locator('#layer-title').inner_text()
    check('layers: first layer open by default', title() == 'Business intent', title())
    pg.locator('button.layer[data-layer="2"]').click()
    check('layers: click opens Orchestration', title() == 'Orchestration', title())
    check('layers: only one expanded', pg.locator('button.layer[aria-expanded="true"]').count() == 1)
    pg.keyboard.press('ArrowDown')
    focused = pg.evaluate("document.activeElement.getAttribute('data-layer')")
    check('layers: ArrowDown moves to layer 4 and focuses it', title() == 'Models and data' and focused == '3', f'{title()} focus={focused}')
    pg.keyboard.press('End'); check('layers: End jumps to layer 5', title() == 'Platform and reliability', title())
    pg.keyboard.press('Home'); check('layers: Home jumps to layer 1', title() == 'Business intent', title())
    ctx.close()

    # 3. Ask about my work, with stubbed voice
    ctx = b.new_context(); ctx.add_init_script(STUB); pg = ctx.new_page()
    pg.goto(f'{BASE}/index.html')
    ans = lambda: pg.locator('[data-answer] p').nth(1).inner_text()
    pg.get_by_role('button', name='What is HKAIVERSE?').click()
    check('ask: HKAIVERSE chip answers', 'personalized AI education' in ans(), ans())
    check('ask: answer is read aloud', pg.evaluate('window.__spoken.slice(-1)[0]') == ans())
    cases = {
        'What GPUs have you worked with?': 'NVIDIA GPU node pools',
        'How did you upgrade Kubernetes?': 'Kubernetes 1.14 to 1.25',
        'What is your education?': "master\u2019s in industrial engineering",
        'Tell me about Leanova': 'Leanova OpEx Solutions is a Lean',
        'How can I contact you?': 'hemanthkyadav07@gmail.com',
        'What roles are you looking for?': 'forward deployed',
        'Do you like pizza?': 'don\u2019t have a written answer',
    }
    for q, want in cases.items():
        pg.fill('#ask-input', q); pg.press('#ask-input', 'Enter')
        check(f'ask: "{q}"', want in ans(), ans()[:90])
    mic = pg.locator('[data-mic]')
    check('ask: Speak button shown when the browser supports it', mic.is_visible())
    mic.click(); pg.wait_for_timeout(150)
    check('ask: spoken question is answered', 'built once and scanned' in ans() and pg.input_value('#ask-input') == 'How do you ship AI safely?', ans()[:80])
    check('ask: Speak button resets after listening', mic.get_attribute('aria-pressed') == 'false')
    ctx.close()

    ctx = b.new_context(); ctx.add_init_script(NO_VOICE); pg = ctx.new_page()
    pg.goto(f'{BASE}/index.html')
    pg.get_by_role('button', name='Roles you want').click()
    check('ask without voice: answer still shown as text', 'forward deployed' in pg.locator('[data-answer] p').nth(1).inner_text())
    check('ask without voice: Speak button hidden', not pg.locator('[data-mic]').is_visible())
    check('ask without voice: explains why', 'Typing works everywhere' in pg.locator('[data-voice-note]').inner_text())
    ctx.close()

    # 4. Presentation
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}); ctx.add_init_script(STUB); pg = ctx.new_page()
    pg.goto(f'{BASE}/present.html')
    cnt = lambda: pg.locator('[data-counter]').inner_text()
    check('present: starts at slide 1', cnt() == 'Slide 1 of 8', cnt())
    clipped = pg.evaluate("[...document.querySelectorAll('.slide')].filter(s=>s.scrollHeight>s.clientHeight+1).length")
    check('present: no slide is clipped at desktop size', clipped == 0, f'{clipped} clipped')
    check('present: Prev disabled on first slide', pg.locator('[data-prev]').is_disabled())
    check('present: only the current slide is exposed', pg.locator('.slide[aria-hidden="false"]').count() == 1 and pg.locator('.slide[inert]').count() == 7)
    pg.keyboard.press('ArrowRight'); check('present: ArrowRight goes to slide 2', cnt() == 'Slide 2 of 8', cnt())
    pg.keyboard.press('End'); check('present: End goes to slide 8, Next disabled', cnt() == 'Slide 8 of 8' and pg.locator('[data-next]').is_disabled(), cnt())
    pg.keyboard.press('Home')
    cap = pg.locator('[data-cap-text]').inner_text()
    check('present: captions show slide 1 script', cap == pg.locator('.slide').first.get_attribute('data-say'))
    pg.locator('[data-play]').click()
    pg.wait_for_function("document.querySelector('[data-play]').getAttribute('aria-pressed') === 'false'", timeout=15000)
    spoken = pg.evaluate('window.__spoken')
    scripts = pg.eval_on_selector_all('.slide', 'els => els.map(e => e.getAttribute("data-say"))')
    check('present: narration reads all 8 slides in order, sentence by sentence', ' '.join(spoken) == ' '.join(scripts), f'{len(spoken)} sentences')
    pg.wait_for_timeout(200)
    check('present: narration ends on slide 8 and resets the button', cnt() == 'Slide 8 of 8' and pg.locator('[data-play]').get_attribute('aria-pressed') == 'false', cnt())
    pg.goto(f'{BASE}/present.html#5'); pg.wait_for_timeout(100); check('present: changing the address to #5 opens slide 5', cnt() == 'Slide 5 of 8', cnt())
    p2 = ctx.new_page(); p2.goto(f'{BASE}/present.html#6'); check('present: opening a #6 link loads slide 6', p2.locator('[data-counter]').inner_text() == 'Slide 6 of 8')
    check('present: "1.14" is not split into two sentences', any('1.14 to 1.25' in x for x in spoken))
    ctx.close()

    ctx = b.new_context(reduced_motion='reduce'); pg = ctx.new_page()
    pg.goto(f'{BASE}/present.html#2')
    tf = pg.evaluate("getComputedStyle(document.querySelector('.slide.before')).transform")
    check('present: reduced motion turns off 3D movement', tf == 'none', tf)
    ctx.close()

    ctx = b.new_context(); ctx.add_init_script(NO_VOICE); pg = ctx.new_page()
    pg.goto(f'{BASE}/present.html')
    check('present without voice: Play disabled, captions still shown', pg.locator('[data-play]').is_disabled() and len(pg.locator('[data-cap-text]').inner_text()) > 50)
    ctx.close()

    # 5. Real browser voice engine present?
    ctx = b.new_context(); pg = ctx.new_page(); pg.goto(f'{BASE}/present.html')
    real = pg.evaluate("typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'")
    check('real Chrome exposes the speech API used by the site', real)
    ctx.close()
    b.close()
srv.shutdown()

fails = [r for r in results if not r[1]]
for n, ok, d in results:
    print(('PASS ' if ok else 'FAIL ') + n + (f'  [{d}]' if (d and not ok) else ''))
print(f'\n{len(results) - len(fails)}/{len(results)} passed')
sys.exit(1 if fails else 0)
