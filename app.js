const sections = [
  ["chapters", "Table of Contents"],
  ["chapter-reader", "The Ten Chapters"],
  ["software-matrix", "Software Matrix"],
  ["agent-control", "Agent Control"],
  ["recipes", "No-Fail Recipes"],
  ["maps", "Visual Maps"],
  ["prompt-library", "Prompt Library"],
  ["checklists", "Checklists"],
  ["glossary", "Glossary"],
  ["media", "Study Room"],
  ["back-cover", "Back Cover"],
];

const chapterCards = [
  {
    id: "chapter-01",
    title: "Start Here",
    goal: "Understand the words, the safety rules, and the one loop you will repeat forever.",
    steps: ["Learn app/project/repo/agent", "Read the no-guess rule", "Use the first checklist"],
  },
  {
    id: "chapter-02",
    title: "Install The Studio",
    goal: "Put the required tools on the computer and know why each one exists.",
    steps: ["Install Cursor and GitHub Desktop", "Create accounts", "Save passwords safely"],
  },
  {
    id: "chapter-03",
    title: "Agent Control System",
    goal: "Make AI agents inspect, plan, build, test, fix, launch, and teach in the right order.",
    steps: ["Start with Scout", "Approve Architect plan", "Let Builder do one step"],
  },
  {
    id: "chapter-04",
    title: "Build A Website From Nothing",
    goal: "Turn an idea into a live marketing website with design, code, save, and deploy steps.",
    steps: ["Make brand board", "Build homepage", "Deploy with Vercel"],
  },
  {
    id: "chapter-05",
    title: "Build A Real Web App",
    goal: "Create login, data, forms, dashboards, settings, and admin workflows.",
    steps: ["Define screens", "Add Supabase", "Test user flow"],
  },
  {
    id: "chapter-06",
    title: "Add AI To Anything",
    goal: "Add chat, document analysis, image workflows, or automation without leaking keys.",
    steps: ["Store API key safely", "Call AI server-side", "Add loading and error states"],
  },
  {
    id: "chapter-07",
    title: "Design And Media Lab",
    goal: "Use Canva, Figma, images, screenshots, icons, diagrams, and PDFs professionally.",
    steps: ["Choose visual target", "Create assets", "Export and document"],
  },
  {
    id: "chapter-08",
    title: "Payments, Accounts, And Data",
    goal: "Use Supabase, Stripe, and environment variables without creating security problems.",
    steps: ["Use test mode", "Protect secrets", "Verify production settings"],
  },
  {
    id: "chapter-09",
    title: "Testing And Debugging",
    goal: "Prove the app works before anyone else touches it.",
    steps: ["Run tests", "Click core flows", "Fix first failure only"],
  },
  {
    id: "chapter-10",
    title: "Launch And Maintenance",
    goal: "Ship, back up, hand off, monitor, update, and recover safely.",
    steps: ["Commit and push", "Deploy", "Run monthly maintenance"],
  },
];

const chapterPages = [
  {
    id: "chapter-01",
    title: "Start Here",
    intro:
      "Welcome to the Terror Dev Bible. This is not a theory book. It is an operating system. You will open apps, paste prompts, check results, save work, and move forward only when a gate passes.",
    sections: [
      {
        heading: "The Seven-Step Loop",
        body:
          "Every project repeats the same loop: open the right app, click the right thing, paste the right prompt, wait for the result, check the result, save the work, continue only after the pass/fail gate is satisfied.",
      },
      {
        heading: "Words You Must Know",
        list: [
          "App — the program you open (Cursor, GitHub Desktop, Vercel).",
          "Project — the folder on your computer that holds the software files.",
          "Repo — the saved copy of your project on GitHub.",
          "Agent — the AI assistant inside Cursor or ChatGPT that reads and edits on your command.",
          "Deploy — publishing your project so other people can open it in a browser.",
        ],
      },
      {
        heading: "The No-Guess Rule",
        body:
          "If a step says deploy, it must also say where to click, what to paste, what should happen, and what to do if it fails. When you feel lost, go to the No-Fail Recipes section and pick the job you need done.",
      },
    ],
    gate: "Do not start building until you can name the first app you will open and the first checklist you will use.",
  },
  {
    id: "chapter-02",
    title: "Install The Studio",
    intro:
      "Before you build anything, install the studio tools once. You are not learning every feature today. You are putting the workshop on your computer.",
    sections: [
      {
        heading: "Install In This Order",
        list: [
          "Cursor — your main coding app.",
          "GitHub Desktop — your save button for code history.",
          "A modern browser — Chrome or Safari for testing.",
          "Optional: Canva or Figma when you need design boards.",
        ],
      },
      {
        heading: "Create Accounts",
        body:
          "Create GitHub, Vercel, Supabase, Stripe, and OpenAI accounts only when a recipe tells you to. Save passwords in a password manager. Never paste API keys into chat.",
      },
      {
        heading: "First Safe Test",
        body:
          "Open Cursor. Click File, then Open Folder. Choose this Terror Dev Bible folder. Open index.html in your browser. If the book opens, your studio is alive.",
      },
    ],
    gate: "Do not continue until Cursor opens a folder and the browser shows this book.",
  },
  {
    id: "chapter-03",
    title: "Agent Control System",
    intro:
      "Agents are powerful and dangerous when used out of order. The seven-agent loop keeps you safe: Scout, Architect, Builder, Tester, Fixer, Launch, Teacher.",
    sections: [
      {
        heading: "Never Skip Scout",
        body:
          "Scout reads the project and explains what exists before anything changes. If you skip Scout, Builder will guess. Guessing creates bugs you cannot explain.",
      },
      {
        heading: "Architect Before Builder",
        body:
          "Architect turns your idea into a written plan with files, screens, data, and tests. Builder implements one approved step at a time. Never let Builder redesign the whole app in one prompt.",
      },
      {
        heading: "Tester And Fixer Narrow Failure",
        body:
          "When something breaks, Tester finds the first failure. Fixer repairs only that failure. Then you rerun the check. You do not continue with a hidden error.",
      },
    ],
    gate: "Open the Agent Control section and copy the Scout prompt before any edit prompt.",
  },
  {
    id: "chapter-04",
    title: "Build A Website From Nothing",
    intro:
      "A marketing website is your fastest win. You are not building a complex app yet. You are building pages people can read on desktop and mobile.",
    sections: [
      {
        heading: "Design Before Code",
        body:
          "Open Canva or Figma first. Create a one-page brand board: logo direction, colors, fonts, hero section, and page sections. This prevents the agent from inventing a random look.",
      },
      {
        heading: "Build The Homepage First",
        body:
          "In Cursor, paste the website recipe prompt with your brief attached. Ask for a simple responsive homepage with navigation, clear text, and image placeholders.",
      },
      {
        heading: "Check In The Browser",
        body:
          "Run the site locally. Click every section. Resize the window to phone width. Fix layout issues before you deploy.",
      },
    ],
    gate: "Do not deploy until the homepage loads locally and GitHub Desktop shows a clean save state.",
  },
  {
    id: "chapter-05",
    title: "Build A Real Web App",
    intro:
      "A web app remembers users, stores data, and reacts to input. This chapter adds login, database tables, forms, and dashboards using Supabase and Cursor.",
    sections: [
      {
        heading: "Name The Screens First",
        body:
          "Write a simple list: login, dashboard, settings, admin. Each screen gets one job. If a screen does two jobs, split it.",
      },
      {
        heading: "Add Supabase Safely",
        body:
          "Create a Supabase project in the browser. Store keys in `.env.local`. Never paste secret keys into agent chat. Use the login and database recipe in the No-Fail Recipes section.",
      },
      {
        heading: "Test One User Journey",
        body:
          "Sign up, log in, create one record, log out, log back in, confirm the record still exists. That is your first real app proof.",
      },
    ],
    gate: "Do not deploy until login works locally and secrets are not in public files.",
  },
  {
    id: "chapter-06",
    title: "Add AI To Anything",
    intro:
      "AI features feel magical but fail dangerously when keys leak or costs run wild. Build AI server-side, show loading states, and cap test usage.",
    sections: [
      {
        heading: "Define The Job",
        body:
          "Write one sentence: what the AI must do, what input it receives, and what output the user sees. Example: summarize an uploaded PDF into five bullet points.",
      },
      {
        heading: "Store Keys In Environment Variables",
        body:
          "Put the OpenAI API key in `.env.local`. Read it on the server only. Browser JavaScript must never contain secret keys.",
      },
      {
        heading: "Add Loading And Error States",
        body:
          "While AI thinks, show a spinner or message. When AI fails, show a friendly error and a retry path. Empty results need a message too.",
      },
    ],
    gate: "Do not ship until a secret scan shows no keys in code and a small test prompt works.",
  },
  {
    id: "chapter-07",
    title: "Design And Media Lab",
    intro:
      "Professional software needs professional visuals. Canva and Figma are not decoration tools here—they are specification tools that tell Builder what to code.",
    sections: [
      {
        heading: "Choose One Visual Target",
        body:
          "Pick a reference: clean SaaS, rustic brand, dark dashboard, or client-provided style. One target prevents endless redesign.",
      },
      {
        heading: "Export Assets With Names",
        body:
          "Export logos, icons, and hero images with clear filenames. Document sizes and where each asset belongs in the app.",
      },
      {
        heading: "Use Screenshots As Proof",
        body:
          "When handing work to a client or future you, save screenshots of desktop and mobile views. Screenshots are pass/fail evidence.",
      },
    ],
    gate: "Do not code a new layout until the brand board or Figma frame is approved.",
  },
  {
    id: "chapter-08",
    title: "Payments, Accounts, And Data",
    intro:
      "Money and user data require discipline. Stripe handles payments. Supabase handles accounts and records. Environment variables keep secrets out of public view.",
    sections: [
      {
        heading: "Start In Stripe Test Mode",
        body:
          "Use Stripe test cards and test products first. Never charge real money while learning. Stripe Checkout is the safest first integration because Stripe hosts the payment page.",
      },
      {
        heading: "Protect Secrets",
        body:
          "API keys, database URLs, and webhook secrets live in `.env.local` locally and in Vercel environment variables in production. Review every commit in GitHub Desktop for accidental secret files.",
      },
      {
        heading: "Verify Production Settings",
        body:
          "Before going live, confirm test mode is off, live keys are set in Vercel, and a small real transaction is reversed or refunded after verification.",
      },
    ],
    gate: "Do not accept live payments until test mode checkout succeeded and secrets are verified.",
  },
  {
    id: "chapter-09",
    title: "Testing And Debugging",
    intro:
      "Testing is proof, not punishment. You click the flows, run automated checks when available, and fix the first failure before touching anything else.",
    sections: [
      {
        heading: "Manual Smoke Test",
        body:
          "Open the app locally. Click every important page, button, form, and login path. Resize to mobile. Note the first broken thing.",
      },
      {
        heading: "Automated Checks",
        body:
          "If the project includes Playwright or other tests, run them from Cursor using the Tester Agent prompt. One failing test is enough to stop launch.",
      },
      {
        heading: "Fix One Issue At A Time",
        body:
          "Paste the error to the Fixer Agent. Rerun the failing check. Save only when the check passes. Stacking unfixed errors creates chaos.",
      },
    ],
    gate: "Do not launch until core flows pass on desktop and mobile.",
  },
  {
    id: "chapter-10",
    title: "Launch And Maintenance",
    intro:
      "Launch is not the finish line. It is the moment your work meets real users. Maintenance keeps the app alive after launch.",
    sections: [
      {
        heading: "Commit And Push",
        body:
          "Review changed files in GitHub Desktop. Write a clear commit summary. Commit. Push. Confirm the remote repo matches your local project.",
      },
      {
        heading: "Deploy On Vercel",
        body:
          "Import the GitHub repo into Vercel. Add environment variables. Deploy. Open the live URL and run the launch smoke test again.",
      },
      {
        heading: "Monthly Maintenance",
        body:
          "Once a month: update dependencies carefully, rerun tests, check billing dashboards, rotate keys if needed, and save a backup export of critical data.",
      },
    ],
    gate: "Do not share the public link until the live site passes the launch checklist.",
  },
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

const software = [
  {
    name: "Cursor",
    what: "Your main coding app. It opens the project folder, reads files, edits code, and runs an AI coding agent.",
    when: ["Build features", "Fix bugs", "Ask about code"],
    avoid: "Do not let it edit before it has inspected the project.",
  },
  {
    name: "Codex",
    what: "Your multi-agent workbench. Use it to plan, research, build, review, and manage repeatable coding tasks.",
    when: ["Big plans", "Parallel work", "Code review"],
    avoid: "Do not send secrets or API keys into prompts.",
  },
  {
    name: "ChatGPT",
    what: "Your thinking room. Use it for explaining concepts, planning, writing prompts, and turning rough ideas into specs.",
    when: ["Learn", "Brainstorm", "Rewrite instructions"],
    avoid: "Do not assume it can see your local files unless you attach or paste them.",
  },
  {
    name: "GitHub Desktop",
    what: "Your save button for code history. It shows changed files and lets you commit without Terminal.",
    when: ["Save progress", "Review changed files", "Push to GitHub"],
    avoid: "Do not commit broken work unless you label it clearly as work in progress.",
  },
  {
    name: "Terminal",
    what: "The command box. Use it when instructions say to run commands like install, test, or start.",
    when: ["Install tools", "Run dev server", "Run tests"],
    avoid: "Do not paste commands you do not understand without asking an agent to explain them.",
  },
  {
    name: "Canva",
    what: "Your design and document studio. Use it for covers, PDFs, client docs, social posts, and polished visuals.",
    when: ["Book design", "Client PDF", "Brand assets"],
    avoid: "Do not use Canva as the source of truth for code or passwords.",
  },
  {
    name: "Figma",
    what: "Your interface mockup board. Use it when you need screens, layouts, and user flows before coding.",
    when: ["App layout", "Design review", "Clickable mockups"],
    avoid: "Do not spend days polishing mockups before the core workflow is clear.",
  },
  {
    name: "Vercel",
    what: "Your launch pad for Next.js websites and apps. It turns GitHub code into a live URL.",
    when: ["Deploy website", "Preview changes", "Host app"],
    avoid: "Do not deploy production until environment variables and tests are checked.",
  },
  {
    name: "Supabase",
    what: "Your backend toolbox for database, login, storage, and secure app data.",
    when: ["Auth", "Database", "File uploads"],
    avoid: "Do not turn off Row Level Security without understanding the risk.",
  },
  {
    name: "Stripe",
    what: "Your payment system. Use Checkout first because Stripe hosts the payment page safely.",
    when: ["One-time payments", "Subscriptions", "Invoices"],
    avoid: "Do not test real cards first. Use Stripe test mode.",
  },
  {
    name: "OpenAI API",
    what: "The AI engine inside your software. Use it for chat, analysis, extraction, automation, and image workflows.",
    when: ["AI features", "Document tools", "Smart assistants"],
    avoid: "Never put API keys in browser code or public GitHub files.",
  },
  {
    name: "Playwright",
    what: "A browser robot that clicks through your app and proves important flows still work.",
    when: ["Launch checks", "Regression tests", "Form testing"],
    avoid: "Do not replace human review. Use it as a safety net.",
  },
];

const agents = [
  {
    role: "Scout Agent",
    job: "Reads the project and explains what exists before anything changes.",
    prompt:
      "Inspect this project. Do not edit files. Tell me what exists, how to run it, what the important files are, and what could break. Explain it like I am brand new.",
  },
  {
    role: "Architect Agent",
    job: "Turns the idea into a build plan with files, data, screens, and tests.",
    prompt:
      "Turn this idea into a beginner-friendly build plan. Include the exact files likely to change, software needed, data/database needs, test steps, and pass/fail checkpoints. Do not edit files yet.",
  },
  {
    role: "Builder Agent",
    job: "Builds one approved step at a time.",
    prompt:
      "Implement only Step 1 from the approved plan. Keep changes small. Do not refactor unrelated code. After editing, list every file changed and explain what changed in plain English.",
  },
  {
    role: "Tester Agent",
    job: "Runs checks and explains failures without hiding details.",
    prompt:
      "Run the project checks and tests available in this repo. If anything fails, explain the failure in beginner language, show the exact command that failed, and recommend the smallest fix.",
  },
  {
    role: "Fixer Agent",
    job: "Fixes only the failing item.",
    prompt:
      "Fix only the failing item. Do not redesign or refactor unrelated code. After the fix, rerun the failing check and tell me whether it passed.",
  },
  {
    role: "Launch Agent",
    job: "Prepares deployment, environment variables, and rollback.",
    prompt:
      "Prepare a launch checklist for this app. Include environment variables, Vercel settings, GitHub status, tests to run, production smoke tests, and rollback instructions.",
  },
  {
    role: "Teacher Agent",
    job: "Explains the work so you learn instead of just clicking buttons.",
    prompt:
      "Explain what we built like I am brand new. Define every technical term, show the user journey, and tell me the next three things I should learn.",
  },
];

const recipes = [
  {
    label: "Recipe 01",
    title: "Start Any New Project",
    software: "ChatGPT or Codex, Cursor, GitHub Desktop",
    open: "Open ChatGPT or Codex first. Keep Cursor closed until the idea is written clearly.",
    click: "Create a new chat or thread. Paste the prompt below.",
    prompt:
      "I want to build: [describe the software]. Act as my Architect Agent. Ask only the questions required to make a beginner-safe build plan. Then give me a no-fail plan with software needed, screens, data, steps, tests, and launch checklist.",
    wait: "You should receive a clear plan with steps and the tools needed.",
    check: "The plan says what app to open first, what files may exist, what data is needed, and how to test.",
    fails: "Paste: `Make this plan more beginner-friendly. Break every vague step into exact clicks and prompts.`",
    save: "Copy the plan into a project note or Markdown file before coding.",
    gate: "Do not continue until the plan has a first step small enough to finish in one sitting.",
  },
  {
    label: "Recipe 02",
    title: "Open A Project In Cursor Safely",
    software: "Cursor",
    open: "Open Cursor from your Applications folder or Dock.",
    click: "Click File, then Open Folder. Choose the project folder. Wait for files to appear in the left sidebar.",
    prompt:
      "Inspect this project. Do not edit files. Tell me what it is, how it is organized, how to run it, how to test it, and what I should not touch yet.",
    wait: "Cursor should answer with project structure, commands, and risks.",
    check: "You can name the app, main folders, run command, test command, and risk areas.",
    fails: "Paste: `You moved too fast. Start over and explain the folder tree one level at a time.`",
    save: "No save yet. This step is read-only.",
    gate: "Do not let Cursor edit files until it explains the project clearly.",
  },
  {
    label: "Recipe 03",
    title: "Build A Website From Nothing",
    software: "Canva/Figma, Cursor, GitHub Desktop, Vercel",
    open: "Open Canva or Figma first to define the look. Then open Cursor.",
    click: "Create a one-page brand board: logo, colors, fonts, page sections, and images needed.",
    prompt:
      "Build a Next.js website from this brief: [paste brief]. Use a professional responsive layout. Include homepage sections, image placeholders, navigation, mobile design, and clear text. Keep the first version simple and working.",
    wait: "The agent should create or edit a working website and tell you how to run it.",
    check: "Homepage loads, mobile layout works, text fits, images have placeholders, and there are no obvious broken sections.",
    fails: "Paste the error into Cursor: `Fix this error only. Explain why it happened and rerun the check.`",
    save: "Open GitHub Desktop, review changed files, type a commit summary, click Commit, then Push.",
    gate: "Do not deploy until the site opens locally and GitHub Desktop shows a clean state.",
  },
  {
    label: "Recipe 04",
    title: "Add Login And Database",
    software: "Supabase, Cursor, GitHub Desktop",
    open: "Open Supabase in your browser. Open Cursor next to it.",
    click: "Create or open a Supabase project. Go to Project Settings for API keys. Never paste secret keys into chat.",
    prompt:
      "Add Supabase login and database support. Use environment variables. Keep keys server-safe. Include setup instructions, required table names, and a beginner test flow.",
    wait: "The agent should add auth/database code and explain required environment variables.",
    check: "Login screen exists, `.env.local` names are documented, database tables are named, and no secret key appears in public files.",
    fails: "Paste: `Audit this implementation for exposed keys and missing Supabase setup steps.`",
    save: "Commit only after local login/database flow is tested or clearly marked as pending setup.",
    gate: "Do not deploy until environment variables are ready for Vercel.",
  },
  {
    label: "Recipe 05",
    title: "Add AI To A Feature",
    software: "OpenAI API, Cursor, GitHub Desktop",
    open: "Open the OpenAI Platform only to manage keys. Open Cursor to implement.",
    click: "Create or locate an API key. Store it in `.env.local`. Do not paste it into agent chat.",
    prompt:
      "Add an AI feature for: [describe feature]. Use server-side API calls only. Read the API key from environment variables. Add loading, error, and empty states. Include a test prompt and cost-safety notes.",
    wait: "The agent should add server-side AI code and UI states.",
    check: "No API key is in code, the UI handles loading/errors, and the feature works with a small test prompt.",
    fails: "Paste: `Review this AI feature for security, cost risk, and missing error handling. Fix only critical issues.`",
    save: "Commit after confirming secrets are not in GitHub Desktop changed files.",
    gate: "Do not push if `.env.local` appears in the commit.",
  },
  {
    label: "Recipe 06",
    title: "Test Before Launch",
    software: "Cursor, Browser, Playwright, GitHub Desktop",
    open: "Open Cursor and your browser.",
    click: "Run the app locally. Click every important page, button, form, login, payment test, and mobile view.",
    prompt:
      "Act as my Tester Agent. Find the test commands in this project, run them, and create a launch smoke-test checklist. If tests fail, stop and explain the first failure.",
    wait: "You should get pass/fail results and a checklist.",
    check: "No blank pages, no console errors that break use, forms work, mobile works, and tests are passing or explained.",
    fails: "Paste: `Fix only the first failing test or launch blocker. Do not change unrelated code.`",
    save: "Commit the final tested state in GitHub Desktop.",
    gate: "Do not launch until the app passes the checklist.",
  },
  {
    label: "Recipe 07",
    title: "Launch On Vercel",
    software: "GitHub, Vercel, Cursor",
    open: "Open Vercel in your browser after your code is pushed to GitHub.",
    click: "Click Add New Project, import the GitHub repo, add environment variables, then deploy.",
    prompt:
      "Prepare my Vercel launch checklist. Include repo status, build command, environment variables, production smoke tests, domain steps, and rollback instructions.",
    wait: "The agent should tell you exactly what to verify before and after deployment.",
    check: "Vercel build passes, live URL opens, key user flow works, and environment variables are present.",
    fails: "Copy the Vercel error and paste: `Explain this Vercel build error in beginner language and give the smallest fix.`",
    save: "After production works, make a release note or commit message marking the launch.",
    gate: "Do not share the link until the live site passes the smoke test.",
  },
  {
    label: "Recipe 08",
    title: "Save Work In GitHub Desktop",
    software: "GitHub Desktop, Cursor",
    open: "Open GitHub Desktop after Cursor finishes an approved step.",
    click: "Review the changed files list. Uncheck anything that looks like secrets, junk, or unrelated files.",
    prompt:
      "Review the current changes and write a clear commit summary and description. Also tell me if any changed file looks risky, secret, generated, or unrelated.",
    wait: "You should get a plain-English summary and a safe commit message.",
    check: "Summary matches the work, no `.env.local` or secret files are included, and you understand what changed.",
    fails: "Paste: `Explain each changed file and tell me which ones I should not commit.`",
    save: "Type the summary, click Commit to main, then click Push origin.",
    gate: "Do not start the next build step until GitHub Desktop shows a clean working tree or only expected changes.",
  },
  {
    label: "Recipe 09",
    title: "Add Stripe Checkout In Test Mode",
    software: "Stripe, Cursor, GitHub Desktop",
    open: "Open Stripe Dashboard in test mode. Open Cursor beside it.",
    click: "Create a test product and copy the test API keys into `.env.local`. Do not paste secret keys into chat.",
    prompt:
      "Add Stripe Checkout in test mode for: [describe product]. Use environment variables, server-side session creation, and a success page. Include setup steps and a test card flow.",
    wait: "The agent should add checkout code and explain required Stripe environment variables.",
    check: "Test checkout opens, test card works, no secret key is in browser code, and success page loads.",
    fails: "Paste: `Audit this Stripe integration for exposed keys and missing webhook or success handling.`",
    save: "Commit after a successful test checkout in test mode.",
    gate: "Do not switch to live mode until test mode checkout passes twice.",
  },
  {
    label: "Recipe 10",
    title: "Set Vercel Environment Variables",
    software: "Vercel, GitHub Desktop, Cursor",
    open: "Open Vercel project settings after your repo is connected.",
    click: "Go to Settings, then Environment Variables. Add each name and value from your local `.env.local` except private local-only values.",
    prompt:
      "List the environment variables this app needs in production, what each one does, and which Vercel environments should receive them. Do not print secret values.",
    wait: "You should get a checklist of variable names and where they belong.",
    check: "Every required variable exists in Vercel, redeploy succeeds, and the live app no longer shows missing-config errors.",
    fails: "Paste the Vercel runtime error: `Explain which environment variable is missing and the smallest fix.`",
    save: "Redeploy after saving variables. Note the deploy time in your launch checklist.",
    gate: "Do not share the production URL until env vars and smoke test both pass.",
  },
  {
    label: "Recipe 11",
    title: "Export Design Assets From Canva",
    software: "Canva, Cursor",
    open: "Open Canva and the project design board first.",
    click: "Select each asset, click Share, then Download. Choose PNG for images and PDF for documents.",
    prompt:
      "I exported these design assets: [list filenames and sizes]. Tell me where each asset should live in this project and what code files likely need updating.",
    wait: "The agent should map assets to folders and list the code files to touch next.",
    check: "Filenames are clear, sizes are documented, and assets live in a project folder such as `public/` or `assets/`.",
    fails: "Paste: `Rename and organize these assets for a beginner-safe project structure.`",
    save: "Add the exported files to the project folder, then commit in GitHub Desktop.",
    gate: "Do not rebuild the layout until assets are in the repo and named consistently.",
  },
];

const maps = [
  {
    title: "Agent Workflow",
    text: "The safe order for every project. Do not let Builder go first.",
    steps: ["Scout", "Architect", "Builder", "Tester", "Fixer", "Launch", "Teacher"],
  },
  {
    title: "GitHub Save Cycle",
    text: "The save loop that keeps work recoverable.",
    steps: ["Review changes", "Write summary", "Commit", "Push", "Confirm clean state"],
  },
  {
    title: "Website Build Cycle",
    text: "The path from idea to live link.",
    steps: ["Idea", "Brand board", "Pages", "Code", "Browser check", "Mobile check", "Deploy"],
  },
  {
    title: "AI Feature Safety",
    text: "The only safe path for API-powered features.",
    steps: ["Define job", "Store key in env", "Server call", "Loading state", "Error state", "Cost check"],
  },
  {
    title: "What To Do When It Breaks",
    text: "Stop guessing and narrow the failure.",
    steps: ["Copy error", "Ask Fixer", "Fix one issue", "Rerun check", "Save only when passed"],
  },
];

const prompts = [
  {
    title: "Project Scout",
    use: "First prompt in any existing project.",
    text:
      "Inspect this project. Do not edit files. Tell me what exists, how to run it, how to test it, what the important files are, and what could break. Explain everything like I am brand new.",
  },
  {
    title: "No-Fail Plan",
    use: "Use before any large feature.",
    text:
      "Make a no-fail implementation plan. Break the work into tiny steps. For each step include: files likely to change, exact command to run, test to perform, what success looks like, and what to do if it fails. Do not edit yet.",
  },
  {
    title: "Tiny Builder",
    use: "Use when approving one build step.",
    text:
      "Implement only the next approved step. Keep the change small. Do not refactor unrelated code. After editing, list the files changed, what changed, and how I can verify it.",
  },
  {
    title: "Failure Explainer",
    use: "Use when anything breaks.",
    text:
      "Explain this error like I am brand new. Tell me what command failed, what the error means, the most likely cause, and the smallest safe fix. Do not guess if the logs do not prove it.",
  },
  {
    title: "Commit Helper",
    use: "Use before saving in GitHub Desktop.",
    text:
      "Review the current changes and write a clear commit summary and description. Also tell me if any changed file looks risky, secret, generated, or unrelated.",
  },
  {
    title: "Launch Helper",
    use: "Use before Vercel deployment.",
    text:
      "Create a launch checklist for this app. Include environment variables, build command, test commands, manual smoke tests, production URL checks, and rollback steps.",
  },
];

const checklists = [
  {
    slug: "project-start",
    title: "Project Start Gate",
    items: [
      "I know the exact app I am opening first.",
      "The agent inspected before editing.",
      "There is a written plan.",
      "The first build step is small.",
      "I know how to save the work.",
    ],
  },
  {
    slug: "build",
    title: "Build Gate",
    items: [
      "The app runs locally.",
      "The changed screen or feature is visible.",
      "The agent listed changed files.",
      "No unrelated redesign happened.",
      "I understand what changed in plain English.",
    ],
  },
  {
    slug: "secret-safety",
    title: "Secret Safety Gate",
    items: [
      "No API key is pasted into chat.",
      "Secrets are stored in `.env.local` or hosting environment variables.",
      "`.env.local` is not being committed.",
      "Browser code does not contain secret keys.",
      "Production variables are set before deploy.",
    ],
  },
  {
    slug: "launch",
    title: "Launch Gate",
    items: [
      "GitHub Desktop shows committed changes.",
      "Tests passed or failures are understood.",
      "Vercel build passed.",
      "The live URL opens.",
      "Main user flow works on desktop and mobile.",
    ],
  },
];

const media = [
  {
    title: "Cursor Official Learn",
    kind: "Official Docs",
    text: "Use this as the main truth source for learning Cursor workflows.",
    url: "https://cursor.com/learn",
  },
  {
    title: "Cursor Coding Agents Tutorial",
    kind: "Video",
    text: "A current video walkthrough for coding with agents.",
    url: "https://www.youtube.com/watch?v=kF2WQgk1LtY&vl=en",
  },
  {
    title: "GitHub Desktop Getting Started",
    kind: "Official Docs",
    text: "Use this when learning how to save and push code without Terminal.",
    url: "https://docs.github.com/en/desktop/overview/getting-started-with-github-desktop",
  },
  {
    title: "Next.js Learn",
    kind: "Official Tutorial",
    text: "Use this to learn the default web app framework.",
    url: "https://nextjs.org/learn",
  },
  {
    title: "Vercel Next.js Deploy",
    kind: "Official Docs",
    text: "Use this when launching Next.js apps.",
    url: "https://vercel.com/docs/frameworks/full-stack/nextjs",
  },
  {
    title: "Supabase Docs",
    kind: "Official Docs",
    text: "Use this for database, login, storage, and security.",
    url: "https://supabase.com/docs",
  },
  {
    title: "Stripe Checkout Quickstart",
    kind: "Official Docs",
    text: "Use this first for payments because Stripe hosts the payment page.",
    url: "https://docs.stripe.com/checkout/quickstart",
  },
  {
    title: "Playwright Intro",
    kind: "Official Docs",
    text: "Use this for browser automation testing.",
    url: "https://playwright.dev/docs/intro",
  },
  {
    title: "OpenAI API Quickstart",
    kind: "Official Docs",
    text: "Use this for adding AI features safely.",
    url: "https://developers.openai.com/api/docs/quickstart",
  },
];

const nav = document.getElementById("chapterNav");
const chapterGrid = document.getElementById("chapterGrid");
const chapterReader = document.getElementById("chapterReader");
const softwareGrid = document.getElementById("softwareGrid");
const agentGrid = document.getElementById("agentGrid");
const recipeList = document.getElementById("recipeList");
const mapGrid = document.getElementById("mapGrid");
const promptGrid = document.getElementById("promptGrid");
const checklistGrid = document.getElementById("checklistGrid");
const glossaryGrid = document.getElementById("glossaryGrid");
const mediaGrid = document.getElementById("mediaGrid");
const searchInput = document.getElementById("searchInput");
const progressBar = document.getElementById("readingProgress");
const progressLabel = document.getElementById("progressLabel");
const searchEmpty = document.getElementById("searchEmpty");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderNav() {
  sections.forEach(([id, title]) => {
    const button = el("button", "nav-button", title);
    button.type = "button";
    button.addEventListener("click", () => scrollToSection(id));
    nav.append(button);
  });
}

function renderChapterCards() {
  chapterCards.forEach((chapter, index) => {
    const card = el("article", "chapter-card is-clickable");
    card.dataset.search = `${chapter.title} ${chapter.goal} ${chapter.steps.join(" ")}`.toLowerCase();
    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `Read Chapter ${index + 1}: ${chapter.title}`);
    card.append(el("span", "chapter-number", String(index + 1)), el("h3", "", chapter.title), el("p", "", chapter.goal));
    const list = el("ul", "tiny-steps");
    chapter.steps.forEach((step) => list.append(el("li", "", step)));
    card.append(list, el("span", "chapter-open-link", "Read chapter →"));
    const openChapter = () => scrollToSection(chapter.id);
    card.addEventListener("click", openChapter);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openChapter();
      }
    });
    chapterGrid.append(card);
  });
}

function renderChapterPages() {
  chapterPages.forEach((chapter, index) => {
    const page = el("article", "chapter-page");
    page.id = chapter.id;
    const searchBits = [chapter.title, chapter.intro, chapter.gate];
    chapter.sections.forEach((section) => {
      searchBits.push(section.heading, section.body || "", ...(section.list || []));
    });
    page.dataset.search = searchBits.join(" ").toLowerCase();

    const opener = el("header", "chapter-page-header");
    opener.append(el("p", "eyebrow", `Chapter ${String(index + 1).padStart(2, "0")}`), el("h3", "", chapter.title));
    page.append(opener, el("p", "chapter-intro", chapter.intro));

    chapter.sections.forEach((section) => {
      const block = el("div", "chapter-block");
      block.append(el("h4", "", section.heading));
      if (section.body) block.append(el("p", "", section.body));
      if (section.list) {
        const list = el("ul", "chapter-list");
        section.list.forEach((item) => list.append(el("li", "", item)));
        block.append(list);
      }
      page.append(block);
    });

    const gate = el("div", "chapter-gate");
    gate.append(el("h4", "", "Chapter Gate"), el("p", "", chapter.gate));
    page.append(gate);

    const navRow = el("div", "chapter-page-nav");
    if (index > 0) {
      const prev = el("button", "ghost-button", `← ${chapterPages[index - 1].title}`);
      prev.type = "button";
      prev.addEventListener("click", () => scrollToSection(chapterPages[index - 1].id));
      navRow.append(prev);
    }
    if (index < chapterPages.length - 1) {
      const next = el("button", "primary-button", `${chapterPages[index + 1].title} →`);
      next.type = "button";
      next.addEventListener("click", () => scrollToSection(chapterPages[index + 1].id));
      navRow.append(next);
    }
    page.append(navRow);
    chapterReader.append(page);
  });
}

function renderSoftware() {
  software.forEach((item) => {
    const card = el("article", "software-card");
    card.dataset.search = `${item.name} ${item.what} ${item.when.join(" ")} ${item.avoid}`.toLowerCase();
    card.append(el("h3", "", item.name), el("p", "", item.what));
    const pillWrap = el("div");
    item.when.forEach((use) => pillWrap.append(el("span", "use-pill", use)));
    card.append(pillWrap, el("p", "", `Avoid: ${item.avoid}`));
    softwareGrid.append(card);
  });
}

function renderAgents() {
  agents.forEach((agent, index) => {
    const card = el("article", "agent-card");
    card.dataset.step = String(index + 1);
    card.dataset.search = `${agent.role} ${agent.job} ${agent.prompt}`.toLowerCase();
    card.append(el("h3", "", agent.role), el("p", "", agent.job));
    card.append(el("div", "prompt-box", agent.prompt), copyButton(agent.prompt));
    agentGrid.append(card);
  });
}

function renderRecipes() {
  const template = document.getElementById("recipeTemplate");
  recipes.forEach((recipe, index) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".recipe-card");
    card.dataset.search = Object.values(recipe).join(" ").toLowerCase();
    card.querySelector(".recipe-badge").textContent = String(index + 1).padStart(2, "0");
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

    recipeList.append(node);
  });
}

function renderMaps() {
  maps.forEach((map) => {
    const card = el("article", "map-card");
    card.dataset.search = `${map.title} ${map.text} ${map.steps.join(" ")}`.toLowerCase();
    card.append(el("h3", "", map.title), el("p", "", map.text));
    const flow = el("div", "flow");
    map.steps.forEach((step, index) => {
      const box = el("div", "flow-step", step);
      box.dataset.index = String(index + 1);
      flow.append(box);
    });
    card.append(flow);
    mapGrid.append(card);
  });
}

function renderPrompts() {
  prompts.forEach((prompt) => {
    const card = el("article", "prompt-card");
    card.dataset.search = `${prompt.title} ${prompt.use} ${prompt.text}`.toLowerCase();
    card.append(el("h3", "", prompt.title), el("p", "", prompt.use), el("div", "prompt-box", prompt.text), copyButton(prompt.text));
    promptGrid.append(card);
  });
}

function renderGlossary() {
  glossary.forEach((entry) => {
    const card = el("article", "glossary-card");
    card.dataset.search = `${entry.term} ${entry.definition}`.toLowerCase();
    card.append(el("h3", "", entry.term), el("p", "", entry.definition));
    glossaryGrid.append(card);
  });
}

function checklistStorageId(group, itemIndex) {
  return `check-${group.slug}-${itemIndex}`;
}

function renderChecklists() {
  checklists.forEach((group) => {
    const card = el("article", "checklist-card");
    card.dataset.search = `${group.title} ${group.items.join(" ")}`.toLowerCase();
    card.append(el("h3", "", group.title));
    const list = el("ul", "check-list");
    group.items.forEach((item, itemIndex) => {
      const id = checklistStorageId(group, itemIndex);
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
      list.append(li);
    });
    card.append(list);
    checklistGrid.append(card);
  });
}

function renderMedia() {
  media.forEach((item) => {
    const card = el("article", "media-card");
    card.dataset.search = `${item.title} ${item.kind} ${item.text}`.toLowerCase();
    card.append(el("p", "eyebrow", item.kind), el("h3", "", item.title), el("p", "", item.text));
    const link = el("a", "", "Open resource");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    card.append(link);
    mediaGrid.append(card);
  });
}

function copyButton(text) {
  const button = el("button", "copy-button", "Copy Prompt");
  button.type = "button";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
      window.setTimeout(() => (button.textContent = "Copy Prompt"), 1400);
    } catch {
      button.textContent = "Select Text";
    }
  });
  return button;
}

function updateProgress() {
  const boxes = [...document.querySelectorAll("[data-check-item]")];
  const done = boxes.filter((box) => box.checked).length;
  const total = boxes.length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  if (progressLabel) progressLabel.textContent = `${done} of ${total} gates passed (${percent}%)`;
}

function wireSearch() {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll("[data-search]").forEach((node) => {
      const show = query.length === 0 || node.dataset.search.includes(query);
      node.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    if (searchEmpty) searchEmpty.classList.toggle("is-hidden", query.length === 0 || visible > 0);
  });
}

function wireActions() {
  document.querySelector("[data-start-reading]").addEventListener("click", () => scrollToSection("chapter-01"));
  document.querySelectorAll("[data-open-section]").forEach((button) => {
    button.addEventListener("click", () => scrollToSection(button.dataset.openSection));
  });
  document.getElementById("printButton").addEventListener("click", () => window.print());
  document.getElementById("resetButton").addEventListener("click", () => {
    Object.keys(localStorage)
      .filter((key) => key.startsWith("check-"))
      .forEach((key) => localStorage.removeItem(key));
    document.querySelectorAll(".check-list input").forEach((box) => {
      box.checked = false;
    });
    updateProgress();
  });
  document.querySelectorAll("[data-mobile-nav]").forEach((button) => {
    button.addEventListener("click", () => scrollToSection(button.dataset.mobileNav));
  });
}

function wireImageFallbacks() {
  document.querySelectorAll("[data-cover-image]").forEach((image) => {
    image.addEventListener("error", () => image.classList.add("is-failed"));
  });
}

function wireReadingProgress() {
  if (!progressBar) return;
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${percent}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();
}

function observeActiveSection() {
  const buttons = [...document.querySelectorAll(".nav-button")];
  const sectionNodes = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = sectionNodes.indexOf(entry.target);
        buttons.forEach((button) => button.classList.remove("is-active"));
        if (buttons[index]) buttons[index].classList.add("is-active");
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
  );
  sectionNodes.forEach((section) => observer.observe(section));
}

renderNav();
renderChapterCards();
renderChapterPages();
renderSoftware();
renderAgents();
renderRecipes();
renderMaps();
renderPrompts();
renderChecklists();
renderGlossary();
renderMedia();
wireSearch();
wireActions();
wireImageFallbacks();
wireReadingProgress();
observeActiveSection();
updateProgress();
