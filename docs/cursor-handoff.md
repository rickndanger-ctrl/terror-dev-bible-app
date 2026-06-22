# Cursor Handoff

## Mission

Improve this into an app-store-quality interactive book while preserving the no-fail teaching system.

## First Prompt To Use In Cursor

```text
Inspect this Terror Dev Bible app. Do not edit files yet. Explain the file structure, how the content is generated, where to add new chapters, where to improve styling, and what could break. Then propose a small plan to improve quality without changing the no-fail recipe system.
```

## Safe Next Improvements

1. Add more no-fail recipes for Stripe, Supabase tables, Vercel environment variables, GitHub Desktop commits, Canva exports, and Playwright tests.
2. Add screenshots into an `assets/screenshots` folder and create a new "Screen Maps" section.
3. Copy the front/back cover PNG files into `assets/covers` and update `index.html` to use relative paths.
4. Add a simple progress meter based on checklist completion.
5. Add a glossary section for beginner definitions.

## Do Not Break

- The app must open from `index.html` without installing packages.
- The pages must stay off-white, rustic, readable, and beginner-safe.
- Copy prompt buttons must stay visible.
- Checklists must remain pass/fail gates.
- Agent prompts must remain direct and safe.
