# Lead review notes (carry-overs for the builder)

Read before starting a task. Items stay here until fixed.

## Open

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
- Hero eyebrow now "ID // BASED IN INDONESIA"; the role already sits in the tagline below the name.
- Hydration error #418 under reduced motion: `CursorPreview` returned `null` when
  `useReducedMotion()` was true, so the client tree differed from the static HTML. It now always
  renders and hides with `motion-safe:` CSS. Rule: never branch rendered markup on
  `useReducedMotion()`; branch only animation values, or hide with CSS.
- Hydration with reduced motion (Task 2 finding): fixed in Task 3; verified with emulated
  reduced motion, no console errors.
- Experience log (2026-12-04): roles at the same company are one entry with a role timeline
  (`groupExperiences`), columns align on a shared 22px first line, date ranges only break at the
  dash, collapsed rows show 3 stack tags plus "+N". Added AWS (Oct 2019) and Bank Indonesia
  (Jan-Feb 2019) internships; all mobile titles read "Mobile Engineer".
- Copy pass (2026-12-04): counts read "12 ORGANIZATIONS" (not roles), names are "AI Care",
  "Callink (Kotlin Compose)", "PT." with a dot; services copy rewritten; tab counts are muted;
  stack lists have no dot separators; the empty bordered gap under Torcons on phones is gone.
