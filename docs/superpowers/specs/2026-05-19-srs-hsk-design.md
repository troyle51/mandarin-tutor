# SRS + HSK Progression — Design Spec

**Date:** 2026-05-19
**Status:** Approved

---

## Overview

Two features shipped together:

1. **Spaced Repetition System (SRS)** — a review mode that resurfaces words the user has studied, scheduled by a binary interval algorithm. Words from both learning tracks feed into one shared review queue.
2. **HSK Track** — a second learning path alongside the existing Pareto track, organized by official HSK levels (1–6) rather than frequency.

The home page becomes a dashboard that surfaces today's review queue and gives equal entry points to both tracks.

---

## Decisions Made

| Question | Decision |
|---|---|
| Data persistence | `localStorage` — no backend for now |
| Navigation structure | Dashboard home (Option C) |
| Review card rating | Binary: Got it / Not yet (Option B) |
| Content tracks | Two parallel tracks — Pareto (existing) + HSK (new) |

---

## Architecture

### New files

| File | Purpose |
|---|---|
| `lib/srs.ts` | SRS data model, algorithm, localStorage read/write |
| `lib/hsk-vocabulary.ts` | HSK 1–6 word lists |
| `app/vocab/page.tsx` | Existing Daily Vocabulary page, moved from `/` to `/vocab` |
| `app/review/page.tsx` | Review session page |
| `app/hsk/page.tsx` | HSK track browser page |

### Modified files

| File | Change |
|---|---|
| `app/page.tsx` | Replaced with Dashboard home |
| `components/Navigation.tsx` | Update nav links: Home · Vocab · HSK · Slang · Lesson · Story |

### Unchanged

Everything else — `WordCard`, `SpeakButton`, `useVoice`, `vocabulary.ts`, Slang Hang, Tiny Lesson, Vocab Story — stays as-is.

---

## SRS Data Model (`lib/srs.ts`)

```ts
interface SRSEntry {
  interval: number     // days until next review (starts at 1)
  dueDate: string      // ISO date string "YYYY-MM-DD"
  reviewCount: number  // total times reviewed
}

type SRSData = Record<string, SRSEntry>  // keyed by character (e.g. "好")
```

**localStorage key:** `srs_data` — one JSON blob for all words across both tracks.

### Algorithm (binary interval)

- **Got it:** `interval = interval × 2`, `dueDate = today + new interval`
- **Not yet:** `interval = 1`, `dueDate = tomorrow`
- **First time added to SRS:** `interval = 1`, `dueDate = today`

### Exported functions

```ts
getSRSData(): SRSData
addToSRS(character: string): void               // called when user marks a word as Known
updateSRS(character: string, gotIt: boolean): void
getDueCharacters(): string[]                    // characters whose dueDate <= today (local date)
getWordSRS(character: string): SRSEntry | null
getSRSStats(): { totalLearned: number, streak: number, accuracy: number }
```

**`getDueCharacters()`** returns character strings only. The review page looks up full word objects from both `vocabBlocks` (Pareto) and `hskByLevel` (HSK) by matching character, then renders them as flip cards.

**"Today"** is always computed using local timezone: `new Date().toLocaleDateString('sv')` (yields `YYYY-MM-DD` in local time, not UTC).

**Streak:** consecutive calendar days with at least one review session completed. Stored as `srs_streak: number` and `srs_last_review_date: string` in localStorage. Incremented when a session completes on a new day; resets to 1 if last review was 2+ days ago.

**Accuracy:** percentage of "Got it" responses across the last 30 individual card reviews. Stored as `srs_accuracy_history: boolean[]` in localStorage, capped at 30 entries (oldest dropped when full).

---

## Dashboard Home (`app/page.tsx`)

Replaces the current Daily Vocabulary page. The existing vocab page moves to `/vocab`.

### Sections (top to bottom)

1. **Greeting** — "Good morning" with today's date
2. **Review card** — green banner showing words due today, "Start Review →" button. Hidden if 0 words due.
3. **Learn new words** — two side-by-side cards:
   - Pareto Track (cyan) — shows current block, progress bar, "Continue →"
   - HSK Track (gold) — shows current HSK level, progress bar, "Continue →"
4. **Stats row** — Words learned · Day streak · Review accuracy (all from `getSRSStats()`)
5. **Explore grid** — 2×2 grid linking to Slang Hang, Tiny Lesson, Vocab Story, and Daily Vocab

### SRS integration with "Mark Known"

When a user marks a word as Known on a WordCard (either track), `addToSRS(character)` is called — the word enters the review queue with `dueDate = today`.

---

## Review Session (`app/review/page.tsx`)

Calls `getDueCharacters()`, then assembles full word objects by looking up each character in both `vocabBlocks` (Pareto) and `hskByLevel` (HSK). The combined list is shuffled before the session starts.

### Session flow

1. **Progress bar** — `current / total` at top, with an End Session button
2. **Flip card** — front shows character + pinyin + 🔊 button, "Reveal" button on tap
3. **After reveal** — English meaning shown, two buttons: ✗ Not yet (red) · ✓ Got it (green)
4. **Rating** — calls `updateSRS(character, gotIt)`, advances to next card
5. **Session complete** — summary card: Got it count · Not yet count · Accuracy % · "Back to Home" button

Words marked "Not yet" are not re-shown in the same session — they simply get a reset interval and appear in the next day's queue.

---

## HSK Track (`app/hsk/page.tsx` + `lib/hsk-vocabulary.ts`)

### Content scope

- **HSK 1:** ~150 words
- **HSK 2:** ~150 words
- **HSK 3:** ~300 words
- **HSK 4:** ~600 words
- HSK 5 and 6 stubbed with a "Coming soon" label for now

### `lib/hsk-vocabulary.ts` structure

```ts
interface HSKWord {
  character: string
  pinyin: string
  english: string
  level: 1 | 2 | 3 | 4 | 5 | 6
}

export const hskWords: HSKWord[]
export const hskByLevel: Record<number, HSKWord[]>
```

### Page layout

- **Level tabs** — HSK 1 through 6 across the top (5 and 6 show "Coming soon")
- **Level header** — word count, learned count, progress bar
- **Word grid** — 2-column, each card shows character + pinyin + english + status badge (learned / due / new)
- **"Add next 10 words" button** — adds the next 10 words (by index order within the level) that are not yet in SRS, calling `addToSRS` on each. Prevents overwhelming the review queue with too many new words at once.
- Words already in SRS show their due badge; learned words show a green ✓

### Navigation

`/vocab` — existing Daily Vocabulary (Pareto track), moved from `/`
`/hsk` — HSK track browser
`/review` — review session

Navigation bar updated: Home · Vocab · HSK · Slang · Lesson · Story

---

## Testing

- `lib/srs.ts` — unit tested: algorithm correctness, due word filtering, streak calculation
- `app/review/page.tsx` — component tested: card flip, Got it / Not yet handlers, session complete state
- Existing tests unchanged

---

## Out of Scope

- Backend / cross-device sync (revisit when app grows)
- SM-2 algorithm (upgrade path exists — just swap `updateSRS` internals)
- HSK 5 and 6 content (stubbed)
- Grammar pattern lessons (future iteration)
- Sentence-level SRS (only vocabulary words for now)
