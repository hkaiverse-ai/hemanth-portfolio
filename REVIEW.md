# Draft review: portfolio refresh (18 Dec 2026)

Draft branch `draft/portfolio-refresh-2026-12-18`, based on `main` at `f9c663ed9d255fa9874f17d77b352e884d6e67a4`. Nothing here is merged or published. Delete this file before merging.

## What changed

| File | Change |
|---|---|
| `index.html` | Skip link; mobile menu button (keyboard and screen-reader friendly); new "Case studies" section linking the three pages; the architecture diagram now has a title, a description and a text version; HKAIVERSE described as personalized AI education delivered with the Leanova OpEx Solutions team; Cisco role shown as Platform Engineer Intern; P&G shown through Tekinvaderz LLC and LTIMindtree; tag colour darkened to meet contrast. |
| `case-studies/kubernetes-gpu-fleet-upgrades.html` | New. The team's estate and Hemanth's own part are in separate columns. |
| `case-studies/secure-delivery-ai-workloads.html` | New. A generic release pattern; no topology, resource names or logs. |
| `case-studies/hkaiverse-learning-workflow.html` | New. A synthetic learner ("Learner A"), labelled as synthetic at the top and on the sample. |
| `assets/case.css`, `assets/nav.js` | New shared style and menu script. Diagrams are built from text, so they stay readable on a phone and are read in order by screen readers. |
| `demos/` | Two proposed demos (MOCK), each with a transcript and a WebVTT caption file. Not recorded. |
| `index.html` (round 2) | Five-layer architecture explorer (keyboard: arrows, Home, End); "Ask about my work" with typed or spoken questions and spoken answers; nav links to Ask me and Presentation. |
| `present.html`, `assets/present.js` | Eight-slide presentation with 3D slide transitions (off when the visitor prefers reduced motion), keyboard control, deep links (`present.html#5`), always-on captions, and optional narration in the browser's own voice, one sentence at a time. |
| `assets/layers.js`, `assets/ask.js` | Scripts for the explorer and the voice Q&A. Answers are written in advance and matched by keywords; nothing is sent to a server or an AI model. |
| `tests/test_portfolio.py` | 60 automated checks (see below). |

## Facts Hemanth must confirm (shown on the pages with a red "[verify]" mark)

| Page | Claim | Why it needs a check |
|---|---|---|
| Kubernetes and GPU | Onboarded about **50** clusters by hand | Own count; no public source |
| Kubernetes and GPU | Later rounds reached **v1.32** through staged rollouts | Was this Hemanth's work or the team's after him? |
| Kubernetes and GPU | GPU models **NVIDIA H100/B200 and AMD MI325X** | Model claim; confirm hands-on use |
| Secure AI delivery | At AT&T, services **fail over to a second region** | Employer detail; confirm it is fine to say |
| HKAIVERSE workflow | Learner AI calls run on **India-region models** | Confirm it is accurate in production and fine to state publicly |

Also confirm the wording "delivered together with the Leanova OpEx Solutions team" (from Hemanth's message, 18 Dec 2026).

## Claims already on `main` that this draft did not change but that need the same check

- "15–20 FTEs of manual work taken over by agents" (index stats and AT&T card)
- "5,000+ hours saved a year" (P&G card) and "about $100K a month" in cost cuts
- "50+ governed agents", "a fully private production network" and "no public endpoint" for HKAIVERSE
- README skills list `GPT-4o, GPT-4.1-mini`, which is older than the current resume
- `resumes/` still holds the 7 Dec versions, not the 18 Dec final resume

## Before merging

- [ ] Confirm or remove every "[verify]" fact, then delete the `verify` class from those spans.
- [ ] Remove `<meta name="robots" content="noindex">` from the three case study pages.
- [ ] Decide whether to replace the files in `resumes/` with the 18 Dec resume.
- [ ] Delete this `REVIEW.md`.

## Sources used

- Hemanth's resume (18 Dec 2026) and public LinkedIn profile.
- https://hkaiverse.ai/ and https://leanovaopexsolutions.com/ (public sites).
- Kubernetes version skew policy and "safely drain a node"; NVIDIA MIG user guide and GPU Operator time-slicing; GitHub's OIDC security hardening guide; Microsoft Learn's private endpoint overview (all linked on the pages).

## Voice: what it does and what to know

- Narration and spoken answers use the browser's built-in speech (`speechSynthesis`). No audio service, API key or account is involved. Voices differ by browser and device.
- Speaking a question uses the browser's speech recognition where it exists (mainly Chrome and Edge). The page tells visitors that the browser maker may process that audio, and typing always works.
- The Q&A answers avoid every fact still marked "[verify]".
- Not verified by ear: the tests replace the voice engine with a recorder, so they prove what would be spoken and in what order, not how it sounds. Listen once in Chrome, Edge and Safari on a phone before publishing.

## Automated checks (`tests/test_portfolio.py`, 60/60 passing on 18 Dec 2026)

- Accessibility scan (axe-core 4: WCAG 2.0 A/AA, 2.1 AA, best practice) on all five pages at 1280 px and 390 px: 0 violations. No sideways scrolling, no JavaScript errors.
- Architecture explorer: default layer, click, one layer open at a time, arrow keys, Home, End.
- Ask about my work: each suggested question; seven typed questions including one with no answer (falls back to email); answers are read aloud; a spoken question (simulated microphone) is answered; without voice support, answers still show and the Speak button is hidden with an explanation.
- Presentation: starts on slide 1; Prev and Next disable at the ends; only the current slide is exposed to screen readers; arrow keys, Home and End; captions match the script; narration reads all eight slides in order, sentence by sentence, then stops; "1.14" is not split into two sentences; deep links (`#5`, `#6`); no slide is clipped on desktop or mobile; reduced motion turns off the 3D movement; without voice, Play is disabled and captions remain.

## Round 1 local checks (headless Chrome, Playwright, axe-core 4)

| Page | Desktop 1280 px | Mobile 390 px |
|---|---|---|
| index.html | no horizontal scroll; axe: 0 violations | no horizontal scroll; axe: 0 violations |
| kubernetes-gpu-fleet-upgrades.html | same | same |
| secure-delivery-ai-workloads.html | same | same |
| hkaiverse-learning-workflow.html | same | same |

- axe rules run: WCAG 2.0 A and AA, WCAG 2.1 AA and best practice. The first run found 7 colour-contrast failures on the existing tag pills (4.44:1); the tag text was darkened and the re-run found none.
- Mobile menu: the button is visible at 390 px; Enter opens it (`aria-expanded="true"`, menu visible); Escape closes it (`aria-expanded="false"`) and returns focus to the button.
- No broken internal links across the four pages.
- Not checked: real devices, Safari and Firefox, screen readers by hand, and the live GitHub Pages build.
