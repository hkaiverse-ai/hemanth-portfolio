# Demo proposals (draft, not recorded)

Two short screen recordings, 60 to 90 seconds each, with captions and a full transcript. Both use synthetic data only. Nothing in this folder is published until Hemanth approves it.

## Labelling rule

Every demo shows one label on screen for its whole length, and the same label in its title and description:

| Label | Meaning |
|---|---|
| **MOCK** | Simulated environment or invented data. Nothing shown is a real system, learner or result. |
| **LIVE (stage)** | A real system, in a test environment, with test accounts and synthetic data only. |

Both demos below are proposed as **MOCK**. A demo is never labelled LIVE if it shows production, an employer system, a real learner or a real customer.

## Demo 1: Upgrading a GPU node pool safely (MOCK, about 75 s)

- **Goal:** show the upgrade order from case study 1, step by step.
- **Setup:** a local `kind` cluster on a laptop. The "GPU" nodes are ordinary nodes given a GPU label; no real GPUs, no employer system.
- **Shots:** terminal and a simple dashboard side by side. Control plane version, new node pool, cordon and drain, health check, old pool removed.
- **On screen the whole time:** `MOCK · local test cluster · simulated GPU nodes`
- **Transcript:** [demo-1-gpu-upgrade.transcript.md](demo-1-gpu-upgrade.transcript.md)
- **Captions:** [demo-1-gpu-upgrade.vtt](demo-1-gpu-upgrade.vtt)

## Demo 2: Learner A's path in HKAIVERSE (MOCK, about 80 s)

- **Goal:** show the personalized learning loop from case study 3.
- **Setup:** mock screens built from the case study page, with the invented "Learner A". No real learner, account, transcript or score.
- **Shots:** gap check, a practice prompt, AI feedback with its "AI-generated, advisory" label, a suggested next step, and the point where a person decides.
- **On screen the whole time:** `MOCK · synthetic learner · not a real person`
- **Transcript:** [demo-2-learning-workflow.transcript.md](demo-2-learning-workflow.transcript.md)
- **Captions:** [demo-2-learning-workflow.vtt](demo-2-learning-workflow.vtt)

## Before recording

- [ ] Hemanth approves both scripts.
- [ ] Captions are burned in or shipped as the `.vtt` file, and match the transcript word for word.
- [ ] No browser tabs, bookmarks, notifications, account names or URLs from real systems appear on screen.
- [ ] Video has a text alternative: the transcript is linked next to the player.
