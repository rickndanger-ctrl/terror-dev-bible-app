# Terror Dev Bible App Agent Rules

These rules apply when an AI agent edits this app.

## Prime Directive

This app must stay beginner-safe. Every workflow must answer:

- What app do I open?
- What button do I click?
- What do I paste into the agent?
- What should happen?
- How do I know it worked?
- What do I do if it fails?
- When am I allowed to move on?

## Editing Rules

- Do not remove the no-fail recipe structure.
- Keep the app static unless the user explicitly asks for a framework.
- Preserve the leather-bound cover direction and off-white rustic ancient page style.
- Keep copy-paste prompts visible and easy to copy.
- Add new workflows as data objects in `app.js` unless layout changes are required.
- Never add API keys, secrets, or private account values.

## Verification

After edits, verify:

- The app opens from `index.html`.
- Search filters cards correctly.
- Copy buttons work or degrade gracefully.
- Checklist state saves in browser local storage.
- Mobile layout stacks cleanly.
- Print view hides sidebar and copy buttons.
