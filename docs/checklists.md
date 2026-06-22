# Terror Dev Bible Checklists

## Project Start Gate

- [ ] I know the exact app I am opening first.
- [ ] The agent inspected before editing.
- [ ] There is a written plan.
- [ ] The first build step is small.
- [ ] I know how to save the work.

## Build Gate

- [ ] The app runs locally.
- [ ] The changed screen or feature is visible.
- [ ] The agent listed changed files.
- [ ] No unrelated redesign happened.
- [ ] I understand what changed in plain English.

## Secret Safety Gate

- [ ] No API key is pasted into chat.
- [ ] Secrets are stored in `.env.local` or hosting environment variables.
- [ ] `.env.local` is not being committed.
- [ ] Browser code does not contain secret keys.
- [ ] Production variables are set before deploy.

## Launch Gate

- [ ] GitHub Desktop shows committed changes.
- [ ] Tests passed or failures are understood.
- [ ] Vercel build passed.
- [ ] The live URL opens.
- [ ] Main user flow works on desktop and mobile.
