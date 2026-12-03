# Lead review notes (carry-overs for the builder)

Read before starting a task. Items stay here until fixed.

## Open

- **Task 8: boot loader LCP (done by the lead; see Fixed).** Lab trace (mobile 412x823 DPR2, 4x CPU,
  Slow 4G, static `out/`) gives LCP 5712 ms with 5.1 s render delay and CLS 0.01. Likely cause: the
  boot greeting swaps words ("Hello" ... "Guten Tag"), and each wider word becomes a new, later LCP
  candidate. Goal: lab LCP <= 2.5 s under the same conditions, without removing the boot loader, the
  greeting cycle, or the sound gate.
  - First confirm which element is the LCP node (Chrome DevTools performance trace or
    `PerformanceObserver` for `largest-contentful-paint`).
  - Make the LCP stable at first paint: the server-rendered overlay must contain, from the first
    frame, one static element whose painted area is larger than any later text or image in the
    overlay (for example the greeting slot rendered at a fixed box with the widest word reserved,
    or a large static mark). Later greeting swaps must not create a bigger candidate.
  - Keep `bootProgress` semantics and its tests; you may lower `minMs` only if the boot still reads
    well (report the value).
  - Note: LCP recording stops at the first user input, so the hero reveal after the gate click
    does not count; do not optimize that path.
  - Verify: re-run the same trace and report before/after LCP, CLS and FCP; all checks green;
    reduced motion and session skip still behave as before. Write `docs/revamp/report-task-8.md`.

- **About copy is owner-approved.** The Discipline paragraph was reworded and capitalized by the
  owner ("I'm a Software and AI Engineer working on Backend and Mobile. ..."). Do not change it.
- **Hero layout (for Task 6).** Nothing may overlap the "HELLO, I'M" label or the hero text block
  (the mockup's Kotlin card did). Mobile reserves an empty scene slot above the text that the 3D
  scene or poster must fill.
- **Generated files.** `next dev` writes `AGENTS.md` at the repo root. Leave it untracked; do not
  edit or commit it.

## Fixed

- Boot loader LCP (Task 8, lead): the HUD frame was server-rendered at `opacity: 0` and only faded
  in after hydration, and the gate hint and pending log lines appeared late as new LCP candidates.
  Frame now renders visible, the hint is painted from the first frame under a fixed-height gate
  slot, and pending log lines are dim (`opacity-25`) instead of hidden. Lab trace (412x823 DPR2,
  4x CPU, Slow 4G, local `out/`): LCP 5712 ms to 1755 ms, CLS 0.01 unchanged.
- Hero eyebrow now "ID // SOFTWARE & AI ENGINEER" (Task 4).
- Hydration with reduced motion (Task 2 finding): fixed in Task 3; verified with emulated
  reduced motion, no console errors.
