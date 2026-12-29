# The Cloister Edition · review record

29 December 2026 · Baseline `061ff67` · Review branch `dev/cloister-edition`

[Desktop capture](today-1366.png) · [Mobile capture](today-412.png) · [Repeatable browser checks](../tests/check.cjs)

## Independent assessments

Each of twelve agents reviewed a distinct area. Scores are desktop / mobile, out of ten. Baselines combine source assessment with rendered checks for the visual and navigation roles. These are qualitative judgements from the review cycle. They are neither human user research nor accessibility certification.

| Role | Baseline | Reviewed | Evidence |
|---|---:|---:|---|
| Abbot | 6 / 5 | 9.4 / 9.1 | Lighter day retained Examen across reload and return to full day. |
| Spiritual Director | 6 / 6 | 9.5 / 9 | Compared the gentle default with opt-in personal tracking and unlogged prayer. |
| Theologian | 7 / 7 | 9.5 / 9.5 | Source recheck after 8.5 / 8.5. Personal seasons, editorial reflections and optional logging are clearly identified. |
| Psychologist | 5 / 5 | 9.5 / 9 | A three-week gap and a mood-only entry produced no praise, quotas or pressure. |
| Contemplative | 6 / 5 | 9 / 9 | Paused and resumed hidden-clock prayer through reload, then finished without logging. |
| Illuminator | 6 / 4 | 9 / 9 | Compared five views and the narrow layout for visual coherence. |
| Typesetter | 6 / 5 | 9.5 / 9 | Reviewed hierarchy, body text and wrapping across the five views. |
| Pilgrim | 5 / 4 | 9 / 9 | Logged yesterday’s Examen in three taps and found Undo at three widths. |
| Infirmarian | 5 / 4 | 9.5 / 9 | Keyboard navigation, skip link, focus, counter labels, calendar dates and quiet timer. |
| Chronicler | 5 / 5 | 9 / 9 | Checked BST dates, historical search, weekly deduplication and calendar dots. |
| Keeper of Secrets | 4 / 4 | 9 / 9 | Conflicting imports kept the original by default. Unreadable data offered recovery. |
| Master Builder | 4 / 3 | 9 / 9 | Tested offline launch and simulated worker update with sibling cache intact. |

## Changes following review

The first screen now puts Lighter day beside the period heading. A shorter mobile banner keeps the prayer button visible at the target width. The daily tab reads Daily on historical dates. Journal fields scroll into view on focus. Trends include units for personal practices. Import failures warn beside the controls. The last pass was regression-tested after these refinements.

## Browser evidence

Chromium emulation covered 320, 360, 390, 412, 683, 768, 1366 and 1920 CSS pixels. All five views fit horizontally. The 683-pixel case approximates the available layout width at 200% zoom on a 1366-pixel screen. It is not a browser zoom test.

At 412 and 1366 pixels the automated suite checked five default views with axe-core, using light and dark respectively. It exercised date arithmetic across both London clock changes, weekly logging, JSON export, conflicting import, cancellation, replacement, undo, offline reload, elapsed-time recovery, scoped erasure, 1,826 synthetic entries, legacy import, malformed data and simulated storage failure. No violations were reported by the selected automated rules. The elapsed-time test backdated the session by 20 minutes and reloaded.

## Publication checkpoints

- Back up real entries privately before any deployment. Review with disposable data on an isolated origin. Different paths on one GitHub Pages host share local storage.
- Check installation and icon masking on a physical Pixel 8. Lock the screen during a timer, check elapsed time on return and listen for optional chimes. Check offline reopening after closing the installed app.
- Check TalkBack and VoiceOver, iOS standalone mode, actual browser zoom and the soft keyboard. These remain manual checks.
- Check any legacy records using their original dates. Historical UTC dates cannot reliably be reconstructed from date-only keys. The new app preserves them.
- Keep publication and devotional edits separate. No merge, Pages change or repository metadata update is included.

## Editorial review

Existing Scripture suggestions, Rosary meditations and Catechism summaries remain in the reading bank. The old unverified Catechism article links and numbering are withheld from display. Paragraph-level sourcing still needs editorial verification. Streak praise is suppressed. The optional Via Felicitatis setting shows precept names only.

The following proposed questions are **outside the app**, pending the author’s approval.

| Precept | Proposed reflection |
|---|---|
| Attention | Where was I truly present today? |
| Non-attachment | What was I willing to release? |
| Discipline | What small act of faithfulness did I undertake? |
| Humility | Where did I allow myself to receive? |
| Hospitality | Whom did I make room for? |
| Joy | Where did I encounter unexpected delight? |
| Love | How did I give myself for another? |

Suggested repository description — A gentle, offline companion for a personal rule of life, contemplative prayer and private journalling.

Suggested topics — `prayer`, `rule-of-life`, `catholic`, `contemplation`, `examen`, `rosary`, `jesus-prayer`, `journal`, `pwa`, `offline-first`, `react`, `accessibility`.
