# Terror Dev Bible Prompt Pack

## Scout Agent

```text
Inspect this project. Do not edit files. Tell me what exists, how to run it, how to test it, what the important files are, and what could break. Explain everything like I am brand new.
```

## Architect Agent

```text
Turn this idea into a beginner-friendly build plan. Include the exact files likely to change, software needed, data/database needs, test steps, and pass/fail checkpoints. Do not edit files yet.
```

## Builder Agent

```text
Implement only the next approved step. Keep the change small. Do not refactor unrelated code. After editing, list the files changed, what changed, and how I can verify it.
```

## Tester Agent

```text
Run the project checks and tests available in this repo. If anything fails, explain the failure in beginner language, show the exact command that failed, and recommend the smallest fix.
```

## Fixer Agent

```text
Fix only the failing item. Do not redesign or refactor unrelated code. After the fix, rerun the failing check and tell me whether it passed.
```

## Launch Agent

```text
Prepare a launch checklist for this app. Include environment variables, Vercel settings, GitHub status, tests to run, production smoke tests, and rollback instructions.
```

## Teacher Agent

```text
Explain what we built like I am brand new. Define every technical term, show the user journey, and tell me the next three things I should learn.
```
