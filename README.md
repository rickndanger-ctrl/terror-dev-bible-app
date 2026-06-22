# The Terror Dev Bible App

This is a static, app-store-style interactive e-book for the **Terror Dev Bible**. Open it directly in Cursor or any browser — no install required.

## Open It

1. Open Cursor.
2. Click **File → Open Folder**.
3. Select this folder.
4. Open `index.html` in your browser (right-click → Open in Browser, or double-click from Finder).

## What Is Inside

- `index.html` — e-book shell: cover, title page, table of contents, chapter reader, appendices.
- `styles.css` — leather-bound cover, off-white parchment pages, mobile reading bar, print layout.
- `app.js` — all book content: ten full chapters, eleven no-fail recipes, agents, glossary, checklists.
- `assets/covers/` — front and back cover art (bundled in-repo).
- `assets/icons/` — PWA icon for Add to Home Screen.
- `manifest.webmanifest` — installable e-book metadata.
- `AGENTS.md` — rules for AI agents editing this book safely.
- `docs/` — source reference material.

## Install As An App (Optional)

On iPhone or Android, open the book in your browser and use **Add to Home Screen**. The cover art and dark theme carry over for a native e-reader feel.

## Print Or Save PDF

Click **Print / Save PDF** in the sidebar.

## Edit The Book

Most content lives in `app.js`:

- Full chapters → `chapterPages`
- TOC cards → `chapterCards`
- Software → `software`
- Agents → `agents`
- Recipes → `recipes` (keep the no-fail 10-field shape)
- Maps → `maps`
- Prompts → `prompts`
- Gates → `checklists`
- Glossary → `glossary`
- Study links → `media`

Every recipe must keep: Goal, Software Needed, Open First, Click Path, Paste This Prompt, Wait For, Check The Result, If It Breaks, Save The Work, Do Not Continue Until.
