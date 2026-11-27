# CertSprints Content Bank

A separate content management workspace for the CertSprints practice games.

It lets the product and content teams manage reusable game content without editing the game interface.

## What can be managed

- Certification course packs
- Game content for Mindset Sprint, Logic Sniper, Blueprint Builder and Narrative Quest
- Foundation, Applied, Advanced and Expert level banks
- Pass marks, round sizes and score multipliers
- Correct answers, distractors, explanations and hints
- Course-specific Blueprint zones and additional cards
- Import and export of complete JSON course packs

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4174`.

## Publishing workflow

1. Select a certification course.
2. Select a game and difficulty level.
3. Add or edit content.
4. Use **Publish changes** to update the Game in the same browser origin.
5. Use **Export** to create the JSON file for engineering handoff, version control or production import.

The deployed Content Bank and Game use separate GitHub repositories but live under the same GitHub Pages origin. This allows the current browser-based prototype to demonstrate the complete workflow. Engineering can replace browser storage with an authenticated API while keeping the same course-pack model.

