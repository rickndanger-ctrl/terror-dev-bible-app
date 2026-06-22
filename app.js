/* =============================================
   DATA
   ============================================= */

const chapterCards = [
  { title: "Start Here", goal: "Understand the words, the safety rules, and the one loop you will repeat forever.", steps: ["Learn app/project/repo/agent", "Read the no-guess rule", "Use the first checklist"] },
  { title: "Install The Studio", goal: "Put the required tools on the computer and know why each one exists.", steps: ["Install Cursor and GitHub Desktop", "Create accounts", "Save passwords safely"] },
  { title: "Agent Control System", goal: "Make AI agents inspect, plan, build, test, fix, launch, and teach in the right order.", steps: ["Start with Scout", "Approve Architect plan", "Let Builder do one step"] },
  { title: "Build A Website From Nothing", goal: "Turn an idea into a live marketing website with design, code, save, and deploy steps.", steps: ["Make brand board", "Build homepage", "Deploy with Vercel"] },
  { title: "Build A Real Web App", goal: "Create login, data, forms, dashboards, settings, and admin workflows.", steps: ["Define screens", "Add Supabase", "Test user flow"] },
  { title: "Add AI To Anything", goal: "Add chat, document analysis, image workflows, or automation without leaking keys.", steps: ["Store API key safely", "Call AI server-side", "Add loading and error states"] },
  { title: "Design And Media Lab", goal: "Use Canva, Figma, images, screenshots, icons, diagrams, and PDFs professionally.", steps: ["Choose visual target", "Create assets", "Export and document"] },
  { title: "Payments, Accounts, And Data", goal: "Use Supabase, Stripe, and environment variables without creating security problems.", steps: ["Use test mode", "Protect secrets", "Verify production settings"] },
  { title: "Testing And Debugging", goal: "Prove the app works before anyone else touches it.", steps: ["Run tests", "Click core flows", "Fix first failure only"] },
  { title: "Launch And Maintenance", goal: "Ship, back up, hand off, monitor, update, and recover safely.", steps: ["Commit and push", "Deploy", "Run monthly maintenance"] },
];

const chapterPages = [
  {
    title: "Start Here",
    intro: "Welcome to the Terror Dev Bible. This is not a theory book. It is an operating system. You will open apps, paste prompts, check results, save work, and move forward only when a gate passes.",
    sections: [
      { heading: "The Seven-Step Loop", body: "Every project repeats the same loop: open the right app, click the right thing, paste the right prompt, wait for the result, check the result, save the work, continue only after the pass/fail gate is satisfied." },
      { heading: "Words You Must Know", list: ["App — the program you open (Cursor, GitHub Desktop, Vercel).", "Project — the folder on your computer that holds the software files.", "Repo — the saved copy of your project on GitHub.", "Agent — the AI assistant inside Cursor or ChatGPT that reads and edits on your command.", "Deploy — publishing your project so other people can open it in a browser."] },
      { heading: "The No-Guess Rule", body: "If a step says deploy, it must also say where to click, what to paste, what should happen, and what to do if it fails. When you feel lost, go to the No-Fail Recipes section and pick the job you need done." },
    ],
    gate: "Do not start building until you can name the first app you will open and the first checklist you will use.",
  },
  {
    title: "Install The Studio",
    intro: "Before you build anything, install the studio tools once. You are not learning every feature today. You are putting the workshop on your computer.",
    sections: [
      { heading: "Install In This Order", list: ["Cursor — your main coding app.", "GitHub Desktop — your save button for code history.", "A modern browser — Chrome or Safari for testing.", "Optional: Canva or Figma when you need design boards."] },
      { heading: "Create Accounts", body: "Create GitHub, Vercel, Supabase, Stripe, and OpenAI accounts only when a recipe tells you to. Save passwords in a password manager. Never paste API keys into chat." },
      { heading: "First Safe Test", body: "Open Cursor. Click File, then Open Folder. Choose this Terror Dev Bible folder. Open index.html in your browser. If the book opens, your studio is alive." },
    ],
    gate: "Do not continue until Cursor opens a folder and the browser shows this book.",
  },
  {
    title: "Agent Control System",
    intro: "Agents are powerful and dangerous when used out of order. The seven-agent loop keeps you safe: Scout, Architect, Builder, Tester, Fixer, Launch, Teacher.",
    sections: [
      { heading: "Never Skip Scout", body: "Scout reads the project and explains what exists before anything changes. If you skip Scout, Builder will guess. Guessing creates bugs you cannot explain." },
      { heading: "Architect Before Builder", body: "Architect turns your idea into a written plan with files, screens, data, and tests. Builder implements one approved step at a time. Never let Builder redesign the whole app in one prompt." },
      { heading: "Tester And Fixer Narrow Failure", body: "When something breaks, Tester finds the first failure. Fixer repairs only that failure. Then you rerun the check. You do not continue with a hidden error." },
    ],
    gate: "Open the Agent Control section and copy the Scout prompt before any edit prompt.",
  },
  {
    title: "Build A Website From Nothing",
    intro: "A marketing website is your fastest win. You are not building a complex app yet. You are building pages people can read on desktop and mobile.",
    sections: [
      { heading: "Design Before Code", body: "Open Canva or Figma first. Create a one-page brand board: logo direction, colors, fonts, hero section, and page sections. This prevents the agent from inventing a random look." },
      { heading: "Build The Homepage First", body: "In Cursor, paste the website recipe prompt with your brief attached. Ask for a simple responsive homepage with navigation, clear text, and image placeholders." },
      { heading: "Check In The Browser", body: "Run the site locally. Click every section. Resize the window to phone width. Fix layout issues before you deploy." },
    ],
    gate: "Do not deploy until the homepage loads locally and GitHub Desktop shows a clean save state.",
  },
  {
    title: "Build A Real Web App",
    intro: "A web app remembers users, stores data, and reacts to input. This chapter adds login, database tables, forms, and dashboards using Supabase and Cursor.",
    sections: [
      { heading: "Name The Screens First", body: "Write a simple list: login, dashboard, settings, admin. Each screen gets one job. If a screen does two jobs, split it." },
      { heading: "Add Supabase Safely", body: "Create a Supabase project in the browser. Store keys in `.env.local`. Never paste secret keys into agent chat. Use the login and database recipe in the No-Fail Recipes section." },
      { heading: "Test One User Journey", body: "Sign up, log in, create one record, log out, log back in, confirm the record still exists. That is your first real app proof." },
    ],
    gate: "Do not deploy until login works locally and secrets are not in public files.",
  },
  {
    title: "Add AI To Anything",
    intro: "AI features feel magical but fail dangerously when keys leak or costs run wild. Build AI server-side, show loading states, and cap test usage.",
    sections: [
      { heading: "Define The Job", body: "Write one sentence: what the AI must do, what input it receives, and what output the user sees. Example: summarize an uploaded PDF into five bullet points." },
      { heading: "Store Keys In Environment Variables", body: "Put the OpenAI API key in `.env.local`. Read it on the server only. Browser JavaScript must never contain secret keys." },
      { heading: "Add Loading And Error States", body: "While AI thinks, show a spinner or message. When AI fails, show a friendly error and a retry path. Empty results need a message too." },
    ],
    gate: "Do not ship until a secret scan shows no keys in code and a small test prompt works.",
  },
  {
    title: "Design And Media Lab",
    intro: "Professional software needs professional visuals. Canva and Figma are specification tools that tell Builder what to code — not just decoration.",
    sections: [
      { heading: "Choose One Visual Target", body: "Pick a reference: clean SaaS, rustic brand, dark dashboard, or client-provided style. One target prevents endless redesign." },
      { heading: "Export Assets With Names", body: "Export logos, icons, and hero images with clear filenames. Document sizes and where each asset belongs in the app." },
      { heading: "Use Screenshots As Proof", body: "When handing work to a client or future you, save screenshots of desktop and mobile views. Screenshots are pass/fail evidence." },
    ],
    gate: "Do not code a new layout until the brand board or Figma frame is approved.",
  },
  {
    title: "Payments, Accounts, And Data",
    intro: "Money and user data require discipline. Stripe handles payments. Supabase handles accounts and records. Environment variables keep secrets out of public view.",
    sections: [
      { heading: "Start In Stripe Test Mode", body: "Use Stripe test cards and test products first. Never charge real money while learning. Stripe Checkout is the safest first integration because Stripe hosts the payment page." },
      { heading: "Protect Secrets", body: "API keys, database URLs, and webhook secrets live in `.env.local` locally and in Vercel environment variables in production. Review every commit in GitHub Desktop for accidental secret files." },
      { heading: "Verify Production Settings", body: "Before going live, confirm test mode is off, live keys are set in Vercel, and a small real transaction is reversed or refunded after verification." },
    ],
    gate: "Do not accept live payments until test mode checkout succeeded and secrets are verified.",
  },
  {
    title: "Testing And Debugging",
    intro: "Testing is proof, not punishment. You click the flows, run automated checks when available, and fix the first failure before touching anything else.",
    sections: [
      { heading: "Manual Smoke Test", body: "Open the app locally. Click every important page, button, form, and login path. Resize to mobile. Note the first broken thing." },
      { heading: "Automated Checks", body: "If the project includes Playwright or other tests, run them from Cursor using the Tester Agent prompt. One failing test is enough to stop launch." },
      { heading: "Fix One Issue At A Time", body: "Paste the error to the Fixer Agent. Rerun the failing check. Save only when the check passes. Stacking unfixed errors creates chaos." },
    ],
    gate: "Do not launch until core flows pass on desktop and mobile.",
  },
  {
    title: "Launch And Maintenance",
    intro: "Launch is not the finish line. It is the moment your work meets real users. Maintenance keeps the app alive after launch.",
    sections: [
      { heading: "Commit And Push", body: "Review changed files in GitHub Desktop. Write a clear commit summary. Commit. Push. Confirm the remote repo matches your local project." },
      { heading: "Deploy On Vercel", body: "Import the GitHub repo into Vercel. Add environment variables. Deploy. Open the live URL and run the launch smoke test again." },
      { heading: "Monthly Maintenance", body: "Once a month: update dependencies carefully, rerun tests, check billing dashboards, rotate keys if needed, and save a backup export of critical data." },
    ],
    gate: "Do not share the public link until the live site passes the launch checklist.",
  },
];

const software = [
  { name: "Cursor", what: "Your main coding app. It opens the project folder, reads files, edits code, and runs an AI coding agent.", when: ["Build features", "Fix bugs", "Ask about code"], avoid: "Do not let it edit before it has inspected the project." },
  { name: "Codex", what: "Your multi-agent workbench. Use it to plan, research, build, review, and manage repeatable coding tasks.", when: ["Big plans", "Parallel work", "Code review"], avoid: "Do not send secrets or API keys into prompts." },
  { name: "ChatGPT", what: "Your thinking room. Use it for explaining concepts, planning, writing prompts, and turning rough ideas into specs.", when: ["Learn", "Brainstorm", "Rewrite instructions"], avoid: "Do not assume it can see your local files unless you attach or paste them." },
  { name: "GitHub Desktop", what: "Your save button for code history. It shows changed files and lets you commit without Terminal.", when: ["Save progress", "Review changed files", "Push to GitHub"], avoid: "Do not commit broken work unless you label it clearly as work in progress." },
  { name: "Terminal", what: "The command box. Use it when instructions say to run commands like install, test, or start.", when: ["Install tools", "Run dev server", "Run tests"], avoid: "Do not paste commands you do not understand without asking an agent to explain them." },
  { name: "Canva", what: "Your design and document studio. Use it for covers, PDFs, client docs, social posts, and polished visuals.", when: ["Book design", "Client PDF", "Brand assets"], avoid: "Do not use Canva as the source of truth for code or passwords." },
  { name: "Figma", what: "Your interface mockup board. Use it when you need screens, layouts, and user flows before coding.", when: ["App layout", "Design review", "Clickable mockups"], avoid: "Do not spend days polishing mockups before the core workflow is clear." },
  { name: "Vercel", what: "Your launch pad for Next.js websites and apps. It turns GitHub code into a live URL.", when: ["Deploy website", "Preview changes", "Host app"], avoid: "Do not deploy production until environment variables and tests are checked." },
  { name: "Supabase", what: "Your backend toolbox for database, login, storage, and secure app data.", when: ["Auth", "Database", "File uploads"], avoid: "Do not turn off Row Level Security without understanding the risk." },
  { name: "Stripe", what: "Your payment system. Use Checkout first because Stripe hosts the payment page safely.", when: ["One-time payments", "Subscriptions", "Invoices"], avoid: "Do not test real cards first. Use Stripe test mode." },
  { name: "OpenAI API", what: "The AI engine inside your software. Use it for chat, analysis, extraction, automation, and image workflows.", when: ["AI features", "Document tools", "Smart assistants"], avoid: "Never put API keys in browser code or public GitHub files." },
  { name: "Playwright", what: "A browser robot that clicks through your app and proves important flows still work.", when: ["Launch checks", "Regression tests", "Form testing"], avoid: "Do not replace human review. Use it as a safety net." },
];

const agents = [
  { role: "Scout Agent", job: "Reads the project and explains what exists before anything changes.", prompt: "Inspect this project. Do not edit files. Tell me what exists, how to run it, what the important files are, and what could break. Explain it like I am brand new." },
  { role: "Architect Agent", job: "Turns the idea into a build plan with files, data, screens, and tests.", prompt: "Turn this idea into a beginner-friendly build plan. Include the exact files likely to change, software needed, data/database needs, test steps, and pass/fail checkpoints. Do not edit files yet." },
  { role: "Builder Agent", job: "Builds one approved step at a time.", prompt: "Implement only Step 1 from the approved plan. Keep changes small. Do not refactor unrelated code. After editing, list every file changed and explain what changed in plain English." },
  { role: "Tester Agent", job: "Runs checks and explains failures without hiding details.", prompt: "Run the project checks and tests available in this repo. If anything fails, explain the failure in beginner language, show the exact command that failed, and recommend the smallest fix." },
  { role: "Fixer Agent", job: "Fixes only the failing item.", prompt: "Fix only the failing item. Do not redesign or refactor unrelated code. After the fix, rerun the failing check and tell me whether it passed." },
  { role: "Launch Agent", job: "Prepares deployment, environment variables, and rollback.", prompt: "Prepare a launch checklist for this app. Include environment variables, Vercel settings, GitHub status, tests to run, production smoke tests, and rollback instructions." },
  { role: "Teacher Agent", job: "Explains the work so you learn instead of just clicking buttons.", prompt: "Explain what we built like I am brand new. Define every technical term, show the user journey, and tell me the next three things I should learn." },
];

const recipes = [
  { label: "Recipe 01", title: "Start Any New Project", software: "ChatGPT or Codex, Cursor, GitHub Desktop", open: "Open ChatGPT or Codex first. Keep Cursor closed until the idea is written clearly.", click: "Create a new chat or thread. Paste the prompt below.", prompt: "I want to build: [describe the software]. Act as my Architect Agent. Ask only the questions required to make a beginner-safe build plan. Then give me a no-fail plan with software needed, screens, data, steps, tests, and launch checklist.", wait: "You should receive a clear plan with steps and the tools needed.", check: "The plan says what app to open first, what files may exist, what data is needed, and how to test.", fails: "Paste: `Make this plan more beginner-friendly. Break every vague step into exact clicks and prompts.`", save: "Copy the plan into a project note or Markdown file before coding.", gate: "Do not continue until the plan has a first step small enough to finish in one sitting." },
  { label: "Recipe 02", title: "Open A Project In Cursor Safely", software: "Cursor", open: "Open Cursor from your Applications folder or Dock.", click: "Click File, then Open Folder. Choose the project folder. Wait for files to appear in the left sidebar.", prompt: "Inspect this project. Do not edit files. Tell me what it is, how it is organized, how to run it, how to test it, and what I should not touch yet.", wait: "Cursor should answer with project structure, commands, and risks.", check: "You can name the app, main folders, run command, test command, and risk areas.", fails: "Paste: `You moved too fast. Start over and explain the folder tree one level at a time.`", save: "No save yet. This step is read-only.", gate: "Do not let Cursor edit files until it explains the project clearly." },
  { label: "Recipe 03", title: "Build A Website From Nothing", software: "Canva/Figma, Cursor, GitHub Desktop, Vercel", open: "Open Canva or Figma first to define the look. Then open Cursor.", click: "Create a one-page brand board: logo, colors, fonts, page sections, and images needed.", prompt: "Build a Next.js website from this brief: [paste brief]. Use a professional responsive layout. Include homepage sections, image placeholders, navigation, mobile design, and clear text. Keep the first version simple and working.", wait: "The agent should create or edit a working website and tell you how to run it.", check: "Homepage loads, mobile layout works, text fits, images have placeholders, and there are no obvious broken sections.", fails: "Paste the error into Cursor: `Fix this error only. Explain why it happened and rerun the check.`", save: "Open GitHub Desktop, review changed files, type a commit summary, click Commit, then Push.", gate: "Do not deploy until the site opens locally and GitHub Desktop shows a clean state." },
  { label: "Recipe 04", title: "Add Login And Database", software: "Supabase, Cursor, GitHub Desktop", open: "Open Supabase in your browser. Open Cursor next to it.", click: "Create or open a Supabase project. Go to Project Settings for API keys. Never paste secret keys into chat.", prompt: "Add Supabase login and database support. Use environment variables. Keep keys server-safe. Include setup instructions, required table names, and a beginner test flow.", wait: "The agent should add auth/database code and explain required environment variables.", check: "Login screen exists, `.env.local` names are documented, database tables are named, and no secret key appears in public files.", fails: "Paste: `Audit this implementation for exposed keys and missing Supabase setup steps.`", save: "Commit only after local login/database flow is tested or clearly marked as pending setup.", gate: "Do not deploy until environment variables are ready for Vercel." },
  { label: "Recipe 05", title: "Add AI To A Feature", software: "OpenAI API, Cursor, GitHub Desktop", open: "Open the OpenAI Platform only to manage keys. Open Cursor to implement.", click: "Create or locate an API key. Store it in `.env.local`. Do not paste it into agent chat.", prompt: "Add an AI feature for: [describe feature]. Use server-side API calls only. Read the API key from environment variables. Add loading, error, and empty states. Include a test prompt and cost-safety notes.", wait: "The agent should add server-side AI code and UI states.", check: "No API key is in code, the UI handles loading/errors, and the feature works with a small test prompt.", fails: "Paste: `Review this AI feature for security, cost risk, and missing error handling. Fix only critical issues.`", save: "Commit after confirming secrets are not in GitHub Desktop changed files.", gate: "Do not push if `.env.local` appears in the commit." },
  { label: "Recipe 06", title: "Test Before Launch", software: "Cursor, Browser, Playwright, GitHub Desktop", open: "Open Cursor and your browser.", click: "Run the app locally. Click every important page, button, form, login, payment test, and mobile view.", prompt: "Act as my Tester Agent. Find the test commands in this project, run them, and create a launch smoke-test checklist. If tests fail, stop and explain the first failure.", wait: "You should get pass/fail results and a checklist.", check: "No blank pages, no console errors that break use, forms work, mobile works, and tests are passing or explained.", fails: "Paste: `Fix only the first failing test or launch blocker. Do not change unrelated code.`", save: "Commit the final tested state in GitHub Desktop.", gate: "Do not launch until the app passes the checklist." },
  { label: "Recipe 07", title: "Launch On Vercel", software: "GitHub, Vercel, Cursor", open: "Open Vercel in your browser after your code is pushed to GitHub.", click: "Click Add New Project, import the GitHub repo, add environment variables, then deploy.", prompt: "Prepare my Vercel launch checklist. Include repo status, build command, environment variables, production smoke tests, domain steps, and rollback instructions.", wait: "The agent should tell you exactly what to verify before and after deployment.", check: "Vercel build passes, live URL opens, key user flow works, and environment variables are present.", fails: "Copy the Vercel error and paste: `Explain this Vercel build error in beginner language and give the smallest fix.`", save: "After production works, make a release note or commit message marking the launch.", gate: "Do not share the link until the live site passes the smoke test." },
  { label: "Recipe 08", title: "Save Work In GitHub Desktop", software: "GitHub Desktop, Cursor", open: "Open GitHub Desktop after Cursor finishes an approved step.", click: "Review the changed files list. Uncheck anything that looks like secrets, junk, or unrelated files.", prompt: "Review the current changes and write a clear commit summary and description. Also tell me if any changed file looks risky, secret, generated, or unrelated.", wait: "You should get a plain-English summary and a safe commit message.", check: "Summary matches the work, no `.env.local` or secret files are included, and you understand what changed.", fails: "Paste: `Explain each changed file and tell me which ones I should not commit.`", save: "Type the summary, click Commit to main, then click Push origin.", gate: "Do not start the next build step until GitHub Desktop shows a clean working tree or only expected changes." },
  { label: "Recipe 09", title: "Add Stripe Checkout In Test Mode", software: "Stripe, Cursor, GitHub Desktop", open: "Open Stripe Dashboard in test mode. Open Cursor beside it.", click: "Create a test product and copy the test API keys into `.env.local`. Do not paste secret keys into chat.", prompt: "Add Stripe Checkout in test mode for: [describe product]. Use environment variables, server-side session creation, and a success page. Include setup steps and a test card flow.", wait: "The agent should add checkout code and explain required Stripe environment variables.", check: "Test checkout opens, test card works, no secret key is in browser code, and success page loads.", fails: "Paste: `Audit this Stripe integration for exposed keys and missing webhook or success handling.`", save: "Commit after a successful test checkout in test mode.", gate: "Do not switch to live mode until test mode checkout passes twice." },
  { label: "Recipe 10", title: "Set Vercel Environment Variables", software: "Vercel, GitHub Desktop, Cursor", open: "Open Vercel project settings after your repo is connected.", click: "Go to Settings, then Environment Variables. Add each name and value from your local `.env.local` except private local-only values.", prompt: "List the environment variables this app needs in production, what each one does, and which Vercel environments should receive them. Do not print secret values.", wait: "You should get a checklist of variable names and where they belong.", check: "Every required variable exists in Vercel, redeploy succeeds, and the live app no longer shows missing-config errors.", fails: "Paste the Vercel runtime error: `Explain which environment variable is missing and the smallest fix.`", save: "Redeploy after saving variables. Note the deploy time in your launch checklist.", gate: "Do not share the production URL until env vars and smoke test both pass." },
  { label: "Recipe 11", title: "Export Design Assets From Canva", software: "Canva, Cursor", open: "Open Canva and the project design board first.", click: "Select each asset, click Share, then Download. Choose PNG for images and PDF for documents.", prompt: "I exported these design assets: [list filenames and sizes]. Tell me where each asset should live in this project and what code files likely need updating.", wait: "The agent should map assets to folders and list the code files to touch next.", check: "Filenames are clear, sizes are documented, and assets live in a project folder such as `public/` or `assets/`.", fails: "Paste: `Rename and organize these assets for a beginner-safe project structure.`", save: "Add the exported files to the project folder, then commit in GitHub Desktop.", gate: "Do not rebuild the layout until assets are in the repo and named consistently." },
];

const maps = [
  { title: "Agent Workflow", text: "The safe order for every project. Do not let Builder go first.", steps: ["Scout", "Architect", "Builder", "Tester", "Fixer", "Launch", "Teacher"] },
  { title: "GitHub Save Cycle", text: "The save loop that keeps work recoverable.", steps: ["Review changes", "Write summary", "Commit", "Push", "Confirm clean state"] },
  { title: "Website Build Cycle", text: "The path from idea to live link.", steps: ["Idea", "Brand board", "Pages", "Code", "Browser check", "Mobile check", "Deploy"] },
  { title: "AI Feature Safety", text: "The only safe path for API-powered features.", steps: ["Define job", "Store key in env", "Server call", "Loading state", "Error state", "Cost check"] },
  { title: "What To Do When It Breaks", text: "Stop guessing and narrow the failure.", steps: ["Copy error", "Ask Fixer", "Fix one issue", "Rerun check", "Save only when passed"] },
];

const prompts = [
  { title: "Project Scout", use: "First prompt in any existing project.", text: "Inspect this project. Do not edit files. Tell me what exists, how to run it, how to test it, what the important files are, and what could break. Explain everything like I am brand new." },
  { title: "No-Fail Plan", use: "Use before any large feature.", text: "Make a no-fail implementation plan. Break the work into tiny steps. For each step include: files likely to change, exact command to run, test to perform, what success looks like, and what to do if it fails. Do not edit yet." },
  { title: "Tiny Builder", use: "Use when approving one build step.", text: "Implement only the next approved step. Keep the change small. Do not refactor unrelated code. After editing, list the files changed, what changed, and how I can verify it." },
  { title: "Failure Explainer", use: "Use when anything breaks.", text: "Explain this error like I am brand new. Tell me what command failed, what the error means, the most likely cause, and the smallest safe fix. Do not guess if the logs do not prove it." },
  { title: "Commit Helper", use: "Use before saving in GitHub Desktop.", text: "Review the current changes and write a clear commit summary and description. Also tell me if any changed file looks risky, secret, generated, or unrelated." },
  { title: "Launch Helper", use: "Use before Vercel deployment.", text: "Create a launch checklist for this app. Include environment variables, build command, test commands, manual smoke tests, production URL checks, and rollback steps." },
];

const checklists = [
  { slug: "project-start", title: "Project Start Gate", items: ["I know the exact app I am opening first.", "The agent inspected before editing.", "There is a written plan.", "The first build step is small.", "I know how to save the work."] },
  { slug: "build", title: "Build Gate", items: ["The app runs locally.", "The changed screen or feature is visible.", "The agent listed changed files.", "No unrelated redesign happened.", "I understand what changed in plain English."] },
  { slug: "secret-safety", title: "Secret Safety Gate", items: ["No API key is pasted into chat.", "Secrets are stored in `.env.local` or hosting environment variables.", "`.env.local` is not being committed.", "Browser code does not contain secret keys.", "Production variables are set before deploy."] },
  { slug: "launch", title: "Launch Gate", items: ["GitHub Desktop shows committed changes.", "Tests passed or failures are understood.", "Vercel build passed.", "The live URL opens.", "Main user flow works on desktop and mobile."] },
];

const glossary = [
  { term: "Agent", definition: "An AI assistant inside Cursor, Codex, or ChatGPT that reads instructions and helps inspect, plan, build, or explain code." },
  { term: "API Key", definition: "A secret password that lets your app talk to a service like OpenAI or Stripe. Never paste it into chat or commit it to GitHub." },
  { term: "Commit", definition: "A saved snapshot of your project changes in GitHub Desktop with a written summary of what changed." },
  { term: "Deploy", definition: "Publishing your project to the internet so people can open it with a URL." },
  { term: "Environment Variable", definition: "A secret or config value stored outside your code, usually in `.env.local` or Vercel settings." },
  { term: "Repo", definition: "The GitHub copy of your project folder that stores history and enables deployment." },
  { term: "Row Level Security", definition: "A Supabase safety feature that controls which user can read or write which database rows." },
  { term: "Smoke Test", definition: "A quick manual check of the most important user flows before launch." },
  { term: "Terminal", definition: "The command box where you run install, test, and start commands when a recipe requires it." },
  { term: "Webhook", definition: "A message Stripe or another service sends to your app when an event happens, like a completed payment." },
];

const media = [
  { title: "Cursor Official Learn", kind: "Official Docs", text: "Use this as the main truth source for learning Cursor workflows.", url: "https://cursor.com/learn" },
  { title: "Cursor Coding Agents Tutorial", kind: "Video", text: "A current video walkthrough for coding with agents.", url: "https://www.youtube.com/watch?v=kF2WQgk1LtY&vl=en" },
  { title: "GitHub Desktop Getting Started", kind: "Official Docs", text: "Use this when learning how to save and push code without Terminal.", url: "https://docs.github.com/en/desktop/overview/getting-started-with-github-desktop" },
  { title: "Next.js Learn", kind: "Official Tutorial", text: "Use this to learn the default web app framework.", url: "https://nextjs.org/learn" },
  { title: "Vercel Next.js Deploy", kind: "Official Docs", text: "Use this when launching Next.js apps.", url: "https://vercel.com/docs/frameworks/full-stack/nextjs" },
  { title: "Supabase Docs", kind: "Official Docs", text: "Use this for database, login, storage, and security.", url: "https://supabase.com/docs" },
  { title: "Stripe Checkout Quickstart", kind: "Official Docs", text: "Use this first for payments because Stripe hosts the payment page.", url: "https://docs.stripe.com/checkout/quickstart" },
  { title: "Playwright Intro", kind: "Official Docs", text: "Use this for browser automation testing.", url: "https://playwright.dev/docs/intro" },
  { title: "OpenAI API Quickstart", kind: "Official Docs", text: "Use this for adding AI features safely.", url: "https://developers.openai.com/api/docs/quickstart" },
];

/* =============================================
   STATE + DOM REFS
   ============================================= */

const pageRegistry = []; // { title, navLabel, el }
let currentPageIndex = 0;

const bookPagesEl    = document.getElementById("bookPages");
const progressBar    = document.getElementById("readingProgress");
const progressLabel  = document.getElementById("progressLabel");
const pageTitleEl    = document.getElementById("pageTitle");
const pageCounterEl  = document.getElementById("pageCounter");
const chapterNavEl   = document.getElementById("chapterNav");
const searchInput    = document.getElementById("searchInput");
const prevBtn        = document.getElementById("prevPage");
const nextBtn        = document.getElementById("nextPage");

/* =============================================
   HELPERS
   ============================================= */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function copyButton(text) {
  const btn = el("button", "copy-button", "Copy Prompt");
  btn.type = "button";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = "Copy Prompt"), 1400);
    } catch {
      btn.textContent = "Select Text";
    }
  });
  return btn;
}

function wirePageScroll(pageEl) {
  pageEl.addEventListener("scroll", () => {
    if (!pageEl.classList.contains("page-active")) return;
    const sh = pageEl.scrollHeight - pageEl.clientHeight;
    const pct = sh > 1 ? Math.min(100, Math.round((pageEl.scrollTop / sh) * 100)) : 100;
    if (progressBar) progressBar.style.width = `${pct}%`;
  }, { passive: true });
}

function resetScrollProgress(pageEl) {
  if (!progressBar) return;
  const sh = pageEl.scrollHeight - pageEl.clientHeight;
  progressBar.style.width = sh > 1 ? "0%" : "100%";
}

function checkId(slug, i) {
  return `check-${slug}-${i}`;
}

/* =============================================
   PAGE BUILDERS
   ============================================= */

function buildCoverPage() {
  const page = el("div", "book-page cover-page");
  page.dataset.search = "cover terror dev bible terror bot labs";

  const inner = el("div", "cover-inner");

  const scene = el("div", "book-scene");
  const shell = el("div", "book-cover-shell");
  const img = document.createElement("img");
  img.className = "cover-art";
  img.src = "./assets/covers/front.png";
  img.alt = "The Terror Dev Bible front cover";
  img.setAttribute("data-cover-image", "");
  img.addEventListener("error", () => img.classList.add("is-failed"));
  const fallback = el("div", "cover-fallback");
  fallback.setAttribute("aria-hidden", "true");
  fallback.append(el("span", "", "The"), el("strong", "", "Terror Dev Bible"));
  shell.append(img, fallback);
  scene.append(shell, el("div", "book-shadow"));

  const info = el("div", "cover-info");
  info.append(el("p", "eyebrow", "Terror Bot Labs"));
  const title = el("h1", "cover-title", "The Terror Dev Bible");
  info.append(title);
  info.append(el("p", "cover-sub", "A No-Fail Custom Software Studio Operating System"));
  const openBtn = el("button", "primary-button cover-cta", "Open the Book \u2192");
  openBtn.type = "button";
  openBtn.addEventListener("click", () => goToPage(1, "forward"));
  info.append(openBtn);

  inner.append(scene, info);
  page.append(inner);
  wirePageScroll(page);
  return page;
}

function buildTitlePage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = "title page terror dev bible terror bot labs digital edition";

  const inner = el("div", "title-page-inner");
  inner.append(
    el("p", "eyebrow", "Terror Bot Labs Presents"),
    el("h2", "title-page-title", "The Terror Dev Bible"),
    el("p", "title-page-sub", "A No-Fail Custom Software Studio Operating System"),
    el("div", "title-page-rule"),
    el("p", "title-page-credit", "By Terror Bot Labs"),
    el("p", "title-page-edition", "Digital E-Book Edition \u00B7 Interactive")
  );

  page.append(inner);
  wirePageScroll(page);
  return page;
}

function buildOneRulePage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = "one rule no guess loop open click paste wait check save continue agents scout architect builder tester fixer launch teacher seven";

  const inner = el("div", "one-rule-inner");

  const left = el("div");
  left.append(el("p", "eyebrow", "Read This First"));
  left.append(el("h2", "", "The One Rule"));
  left.append(el("p", "", "Do not guess. Every project moves through the same loop:"));
  left.append(el("p", "one-rule-loop", "Open the right app. Paste the right prompt. Wait for the result. Check the result. Save the work. Continue only after the gate passes."));

  const safety = el("div", "safety-card");
  safety.append(el("span", "safety-number", "7"));
  safety.append(el("p", "", "No-fail agents run in this order: Scout, Architect, Builder, Tester, Fixer, Launch, Teacher."));

  inner.append(left, safety);
  page.append(inner);
  wirePageScroll(page);
  return page;
}

function buildTOCPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = chapterCards.map(c => `${c.title} ${c.goal}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "The Book Path"), el("h2", "", "Table of Contents"));
  page.append(top);
  page.append(el("p", "page-intro", "Tap a chapter to read it. Start at Chapter 1 when lost. Jump to Recipes when you know the job."));

  const grid = el("div", "chapter-grid");
  chapterCards.forEach((chapter, i) => {
    const card = el("article", "chapter-card");
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `Read Chapter ${i + 1}: ${chapter.title}`);
    const chapterPageIdx = 4 + i;
    const jump = () => goToPage(chapterPageIdx, "forward");
    card.addEventListener("click", jump);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jump(); } });
    card.append(el("span", "chapter-number", String(i + 1)));
    card.append(el("h3", "", chapter.title));
    card.append(el("p", "", chapter.goal));
    const steps = el("ul", "tiny-steps");
    chapter.steps.forEach(s => steps.append(el("li", "", s)));
    card.append(steps);
    card.append(el("span", "chapter-open-link", "Read chapter \u2192"));
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildChapterPage(chapter, chapterIndex) {
  const page = el("div", "book-page content-page");
  const parts = [chapter.title, chapter.intro, chapter.gate];
  chapter.sections.forEach(s => { parts.push(s.heading, s.body || "", ...(s.list || [])); });
  page.dataset.search = parts.join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", `Chapter ${String(chapterIndex + 1).padStart(2, "0")}`));
  top.append(el("h2", "", chapter.title));
  page.append(top);
  page.append(el("p", "chapter-intro-text", chapter.intro));

  chapter.sections.forEach(section => {
    const block = el("div", "chapter-section-block");
    block.append(el("h4", "", section.heading));
    if (section.body) block.append(el("p", "", section.body));
    if (section.list) {
      const list = el("ul");
      section.list.forEach(item => list.append(el("li", "", item)));
      block.append(list);
    }
    page.append(block);
  });

  const gate = el("div", "chapter-gate-box");
  gate.append(el("h4", "", "Chapter Gate"));
  gate.append(el("p", "", chapter.gate));
  page.append(gate);

  wirePageScroll(page);
  return page;
}

function buildSoftwarePage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = software.map(s => `${s.name} ${s.what} ${s.when.join(" ")} ${s.avoid}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Command Table"), el("h2", "", "What Software Do I Use?"));
  page.append(top);

  const grid = el("div", "software-grid");
  software.forEach(item => {
    const card = el("article", "software-card");
    card.append(el("h3", "", item.name), el("p", "", item.what));
    const pills = el("div");
    item.when.forEach(use => pills.append(el("span", "use-pill", use)));
    card.append(pills, el("p", "", `Avoid: ${item.avoid}`));
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildAgentPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = agents.map(a => `${a.role} ${a.job} ${a.prompt}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Agent Control System"), el("h2", "", "The Seven-Agent Build Loop"));
  page.append(top);
  page.append(el("p", "page-intro", "Use these roles every time. Do not skip Scout. Do not let Builder touch code until Architect has a plan."));

  const grid = el("div", "agent-grid");
  agents.forEach((agent, i) => {
    const card = el("article", "agent-card");
    card.dataset.step = String(i + 1);
    card.append(el("h3", "", agent.role), el("p", "", agent.job));
    card.append(el("div", "prompt-box", agent.prompt), copyButton(agent.prompt));
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildRecipesPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = recipes.map(r => Object.values(r).join(" ")).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "No-Fail Recipes"), el("h2", "", "Open, Click, Paste, Check"));
  page.append(top);
  page.append(el("p", "page-intro", "Eleven recipes. Same shape every time. Pick the job, follow every box, pass the gate."));

  const template = document.getElementById("recipeTemplate");
  const list = el("div", "recipe-list");

  recipes.forEach((recipe, i) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".recipe-card");
    card.querySelector(".recipe-badge").textContent = String(i + 1).padStart(2, "0");
    card.querySelector(".eyebrow").textContent = recipe.label;
    card.querySelector("h3").textContent = recipe.title;

    const stepMap = [
      ["Goal", recipe.title],
      ["Software Needed", recipe.software],
      ["Open First", recipe.open],
      ["Click Path", recipe.click],
      ["Paste This Prompt", recipe.prompt],
      ["Wait For", recipe.wait],
      ["Check The Result", recipe.check],
      ["If It Breaks", recipe.fails],
      ["Save The Work", recipe.save],
      ["Do Not Continue Until", recipe.gate],
    ];

    const steps = card.querySelector(".recipe-steps");
    stepMap.forEach(([label, value]) => {
      const box = el("div", "step-box");
      box.append(el("h4", "", label));
      if (label === "Paste This Prompt") {
        box.append(el("div", "prompt-box", value), copyButton(value));
      } else {
        box.append(el("p", "", value));
      }
      steps.append(box);
    });

    list.append(node);
  });

  page.append(list);
  wirePageScroll(page);
  return page;
}

function buildMapsPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = maps.map(m => `${m.title} ${m.text} ${m.steps.join(" ")}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Visual Maps"), el("h2", "", "See The System Before You Touch It"));
  page.append(top);
  page.append(el("p", "page-intro", "These maps are simple on purpose. Follow the boxes from top to bottom. Do not skip a checkpoint."));

  const grid = el("div", "map-grid");
  maps.forEach(map => {
    const card = el("article", "map-card");
    card.append(el("h3", "", map.title), el("p", "", map.text));
    const flow = el("div", "flow");
    map.steps.forEach((step, i) => {
      const box = el("div", "flow-step", step);
      box.dataset.index = String(i + 1);
      flow.append(box);
    });
    card.append(flow);
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildPromptsPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = prompts.map(p => `${p.title} ${p.use} ${p.text}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Copy-Paste Library"), el("h2", "", "Master Prompts"));
  page.append(top);

  const grid = el("div", "prompt-grid");
  prompts.forEach(prompt => {
    const card = el("article", "prompt-card");
    card.append(el("h3", "", prompt.title), el("p", "", prompt.use));
    card.append(el("div", "prompt-box", prompt.text), copyButton(prompt.text));
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildChecklistsPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = checklists.map(g => `${g.title} ${g.items.join(" ")}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Pass / Fail Gates"), el("h2", "", "Do Not Continue Until"));
  page.append(top);

  const grid = el("div", "checklist-grid");
  checklists.forEach(group => {
    const card = el("article", "checklist-card");
    card.append(el("h3", "", group.title));
    const listEl = el("ul", "check-list");
    group.items.forEach((item, itemIdx) => {
      const id = checkId(group.slug, itemIdx);
      const li = el("li");
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = id;
      checkbox.dataset.checkItem = "true";
      checkbox.checked = localStorage.getItem(id) === "true";
      checkbox.addEventListener("change", () => {
        localStorage.setItem(id, checkbox.checked);
        updateProgress();
      });
      label.append(checkbox, document.createTextNode(item));
      li.append(label);
      listEl.append(li);
    });
    card.append(listEl);
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildGlossaryPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = glossary.map(g => `${g.term} ${g.definition}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Beginner Dictionary"), el("h2", "", "Glossary"));
  page.append(top);
  page.append(el("p", "page-intro", "Plain definitions for every term used in this book."));

  const grid = el("div", "glossary-grid");
  glossary.forEach(entry => {
    const card = el("article", "glossary-card");
    card.append(el("h3", "", entry.term), el("p", "", entry.definition));
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildMediaPage() {
  const page = el("div", "book-page content-page");
  page.dataset.search = media.map(m => `${m.title} ${m.kind} ${m.text}`).join(" ").toLowerCase();

  const top = el("div", "page-top");
  top.append(el("p", "eyebrow", "Videos And References"), el("h2", "", "Study Room"));
  page.append(top);
  page.append(el("p", "page-intro", "Use official docs for truth. Use videos when you need to see the screen. Links open in a new tab."));

  const grid = el("div", "media-grid");
  media.forEach(item => {
    const card = el("article", "media-card");
    card.append(el("p", "eyebrow", item.kind), el("h3", "", item.title), el("p", "", item.text));
    const link = el("a", "", "Open resource");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    card.append(link);
    grid.append(card);
  });

  page.append(grid);
  wirePageScroll(page);
  return page;
}

function buildBackCoverPage() {
  const page = el("div", "book-page back-cover-page");
  page.dataset.search = "back cover final law save test ship confidence terror dev bible";

  const inner = el("div", "back-cover-inner");
  const img = document.createElement("img");
  img.className = "back-cover-art";
  img.src = "./assets/covers/back.png";
  img.alt = "The Terror Dev Bible back cover";
  img.addEventListener("error", () => img.classList.add("is-failed"));

  const text = el("div", "back-cover-text");
  text.append(el("p", "eyebrow", "Final Law"));
  text.append(el("h2", "", "In The Beginning Was The Code"));
  text.append(el("p", "", "Save your work. Test your work. Ask the agent to explain the work. Then ship with confidence."));

  inner.append(img, text);
  page.append(inner);
  wirePageScroll(page);
  return page;
}

/* =============================================
   BOOK BUILDER
   ============================================= */

function buildBook() {
  function register(title, navLabel, pageEl) {
    pageRegistry.push({ title, navLabel, el: pageEl });
    bookPagesEl.append(pageEl);
  }

  register("Cover", "Cover", buildCoverPage());
  register("Title Page", "Title Page", buildTitlePage());
  register("The One Rule", "The One Rule", buildOneRulePage());
  register("Table of Contents", "Contents", buildTOCPage());

  chapterPages.forEach((ch, i) => {
    register(ch.title, `Ch. ${i + 1}  \u00B7  ${ch.title}`, buildChapterPage(ch, i));
  });

  register("Software Matrix", "Software Matrix", buildSoftwarePage());
  register("Agent Control", "Agent Control", buildAgentPage());
  register("No-Fail Recipes", "Recipes", buildRecipesPage());
  register("Visual Maps", "Visual Maps", buildMapsPage());
  register("Prompt Library", "Prompts", buildPromptsPage());
  register("Pass / Fail Gates", "Checklists", buildChecklistsPage());
  register("Glossary", "Glossary", buildGlossaryPage());
  register("Study Room", "Study Room", buildMediaPage());
  register("Back Cover", "Back Cover", buildBackCoverPage());

  pageRegistry[0].el.classList.add("page-active");
  updateControls();
}

/* =============================================
   NAVIGATION
   ============================================= */

function goToPage(newIndex, direction) {
  if (newIndex < 0 || newIndex >= pageRegistry.length || newIndex === currentPageIndex) return;

  const dir = direction ?? (newIndex > currentPageIndex ? "forward" : "backward");
  const isForward = dir === "forward";

  const oldEl = pageRegistry[currentPageIndex].el;
  const newEl = pageRegistry[newIndex].el;

  newEl.classList.add(isForward ? "page-from-right" : "page-from-left");
  void newEl.offsetWidth; // force reflow so initial transform applies before transition

  oldEl.classList.remove("page-active");
  oldEl.classList.add(isForward ? "page-exit-left" : "page-exit-right");

  newEl.classList.remove("page-from-right", "page-from-left");
  newEl.classList.add("page-active");

  newEl.scrollTop = 0;
  resetScrollProgress(newEl);

  setTimeout(() => oldEl.classList.remove("page-exit-left", "page-exit-right"), 400);

  currentPageIndex = newIndex;
  updateControls();
}

function updateControls() {
  if (pageTitleEl)   pageTitleEl.textContent   = pageRegistry[currentPageIndex].title;
  if (pageCounterEl) pageCounterEl.textContent = `${currentPageIndex + 1} of ${pageRegistry.length}`;
  if (prevBtn) prevBtn.disabled = currentPageIndex === 0;
  if (nextBtn) nextBtn.disabled = currentPageIndex === pageRegistry.length - 1;

  document.querySelectorAll(".nav-button").forEach((btn, i) => {
    btn.classList.toggle("is-active", i === currentPageIndex);
  });
}

function buildSidebarNav() {
  pageRegistry.forEach(({ navLabel }, i) => {
    const btn = el("button", "nav-button", navLabel);
    btn.type = "button";
    btn.addEventListener("click", () => goToPage(i));
    chapterNavEl.append(btn);
  });
}

/* =============================================
   KEYBOARD + TOUCH
   ============================================= */

function wireKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")  goToPage(currentPageIndex + 1, "forward");
    if (e.key === "ArrowLeft"  || e.key === "ArrowUp")    goToPage(currentPageIndex - 1, "backward");
  });
}

function wireTouch() {
  let startX = 0, startY = 0;
  bookPagesEl.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  bookPagesEl.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      dx < 0 ? goToPage(currentPageIndex + 1, "forward") : goToPage(currentPageIndex - 1, "backward");
    }
  }, { passive: true });
}

/* =============================================
   SEARCH
   ============================================= */

function wireSearch() {
  if (!searchInput) return;
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    document.querySelectorAll(".nav-button").forEach((btn, i) => {
      if (!query) { btn.classList.remove("is-hidden"); return; }
      const text = (pageRegistry[i].el.dataset.search || "") + " " + pageRegistry[i].navLabel.toLowerCase();
      btn.classList.toggle("is-hidden", !text.includes(query));
    });
  });
}

/* =============================================
   PROGRESS + PRINT + RESET
   ============================================= */

function updateProgress() {
  const boxes = [...document.querySelectorAll("[data-check-item]")];
  const done  = boxes.filter(b => b.checked).length;
  const total = boxes.length;
  const pct   = total ? Math.round((done / total) * 100) : 0;
  if (progressLabel) progressLabel.textContent = `${done} of ${total} gates passed (${pct}%)`;
}

function wireActions() {
  if (prevBtn) prevBtn.addEventListener("click", () => goToPage(currentPageIndex - 1, "backward"));
  if (nextBtn) nextBtn.addEventListener("click", () => goToPage(currentPageIndex + 1, "forward"));

  const printBtn = document.getElementById("printButton");
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  const resetBtn = document.getElementById("resetButton");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    Object.keys(localStorage).filter(k => k.startsWith("check-")).forEach(k => localStorage.removeItem(k));
    document.querySelectorAll("[data-check-item]").forEach(box => (box.checked = false));
    updateProgress();
  });
}

/* =============================================
   INIT
   ============================================= */

buildBook();
buildSidebarNav();
wireKeyboard();
wireTouch();
wireSearch();
wireActions();
updateProgress();
