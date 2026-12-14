window.ROADMAP_DATA = window.ROADMAP_DATA || {};

window.ROADMAP_DATA.en = {
  langCode: "en",
  brandTitle: "AI Automation Roadmap",
  heroBadges: [
    { text: "Zero to Job-Ready · No Code Start", tone: "blue" },
    { text: "Remote · Spain 2027", tone: "violet" },
    { text: "Tourism + Fluent Spanish", tone: "orange" }
  ],
  heroTitle: "Step-by-Step AI Automation Study Plan (6 Months)",
  heroSubtitle: "A visual, jargon-free roadmap for a complete non-technical beginner: spend 1.5–2 hours/day mastering n8n, APIs, AI Agents, and RAG, turn tourism domain knowledge + fluent Spanish into a real portfolio, and land a remote role or first clients.",
  ui: {
    progressLabel: "Overall Progress",
    progressCount: (done, total) => `${done} of ${total} weeks completed`,
    resetBtn: "Reset",
    resetConfirm: "Reset all checked progress?",
    copySyncBtn: "🔗 Save / Sync Progress Link",
    syncCopiedToast: "Progress link copied! Send it to yourself (e.g. Telegram) to open the exact same progress on your laptop.",
    syncRestoredBanner: "Progress restored from your shared link and saved in this browser.",
    undoSync: "Undo",
    syncUndoneToast: "Previous progress restored.",
    manualCopyPrompt: "Copy this link / text manually:",
    dismiss: "Dismiss",
    themeLight: "☀️ Light",
    themeDark: "🌙 Dark",
    tabs: [
      { id: "roadmap", label: "1. 6-Month Roadmap (24 Weeks)" },
      { id: "courses", label: "2. Where to Learn (Courses)" },
      { id: "glossary", label: "3. Plain Glossary + Demo + AI Tutor" },
      { id: "practice", label: "4. Routine, Budget & Portfolio" }
    ],
    prevMonth: "← Previous",
    nextMonth: "Next →",
    budgetPrefix: "Cost:",
    flowHeading: "What you will build this month",
    flowHint: "Visual data flow",
    whyPrefix: "Why this order matters:",
    weeksHeading: "Weekly Breakdown (click \"Details\" for exact step-by-step tasks)",
    paceTag: "1.5–2 hrs/day",
    expandLabel: "Details",
    collapseLabel: "Hide",
    topicsLabel: "What to learn",
    practiceLabel: "Hands-on practice",
    checkLabel: "Ready to move on when...",
    resourceLabel: "Main lesson this week:",
    monthProjectHeading: "Main Hands-On Project This Month",
    monthCoursesHeading: "Courses & Resources for This Month",
    trackHeading: "Spain Market Specialization: Choose Your Track",
    trackSub: "Both tracks build directly on your n8n foundation — toggle to compare.",
    trackABtn: "Track A: Corporate / Hiring",
    trackBBtn: "Track B: Local SMBs / Tourism",
    coursesTitle: "Curated Beginner Courses (Free + 1 Budget Pick)",
    coursesSub: "90% of this roadmap is completely free. All learning resources prioritize English and Ukrainian — use built-in captions or Chrome page translation whenever helpful.",
    udemyWarning: "Tip on the Udemy course (Arnold Oberleiter): it's a very practical course (~14.5h, 4.6★), but never buy it at full price (€80+) — Udemy runs €10–15 sales weekly. Start it in Month 2 after finishing the free n8n Academy Foundations so the basics feel natural.",
    courseFilters: [
      { id: "all", label: "All" },
      { id: "free", label: "100% Free" },
      { id: "paid", label: "Budget (€10–15)" },
      { id: "ua", label: "Ukrainian (UA)" },
      { id: "en", label: "English (EN)" }
    ],
    tipPrefix: "Tip:",
    openResource: "Open resource ↗",
    demoBadge: "Interactive Demo",
    demoHint: "Click different customer messages below",
    demoTitle: "How AI Automation turns messy human text into clean data (JSON)",
    demoSub: "This is exactly what you'll build in the first 2 months. A customer writes casually on WhatsApp — your workflow extracts structured fields for a CRM and reacts instantly.",
    demoCol1: "1. WhatsApp Message",
    demoCol1Tag: "Customer",
    demoCol1Note: "Problem: Excel, Google Sheets, and CRMs can't understand raw conversational text.",
    demoCol2: "2. AI Output (Structured JSON)",
    demoCol2Tag: "n8n + LLM",
    demoCol3: "3. Automatic System Action",
    demoCol3Tag: "Result",
    promptsTitle: "What to Ask ChatGPT / Claude When Stuck",
    promptsSub: "Never panic at a technical error — use AI as your 24/7 private tutor. Click to copy any ready-to-use prompt:",
    copyPromptBtn: "📋 Copy Prompt",
    promptCopiedToast: "Prompt copied! Paste it straight into ChatGPT or Claude.",
    glossaryTitle: "10 Key IT Terms Explained with Tourism Analogies",
    glossarySub: "Don't memorize textbook definitions — just grasp the everyday role of each building block.",
    analogyPrefix: "Analogy:",
    footerText: "Progress saves locally in your browser with zero signup · Mobile-friendly & offline-ready"
  },
  stats: [
    { icon: "clock", tone: "blue", kicker: "Daily Pace", value: "1.5–2 hrs / day", sub: "~10–12 hrs per week" },
    { icon: "dollar", tone: "green", kicker: "Course Budget", value: "€0–€15 total", sub: "90% free official resources" },
    { icon: "server", tone: "orange", kicker: "Tools (Month 2+)", value: "$5–15 / mo", sub: "LLM API + cheap VPS" },
    { icon: "trend", tone: "violet", kicker: "Spain Benchmark", value: "€18k–€30k junior", sub: "€35k–€55k mid-level" }
  ],
  day0: {
    badge: "Day 0 · Try Tonight (€0)",
    title: "Test-drive AI Automation in 30 minutes (no installs)",
    sub: "You don't need to commit to 6 months on day one. Do these 3 easy steps tonight to see if this clicks for you:",
    doneCount: (done, total) => `${done}/${total} done`,
    steps: [
      {
        id: "d0s1",
        title: "1. Watch a 15-min n8n beginner intro (UA / EN)",
        desc: "See visual workflow blocks snapping together without traditional coding — instantly removes the fear of IT.",
        linkText: "Open YouTube intro (UA) ↗",
        url: "https://www.youtube.com/results?search_query=n8n+%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D1%8E+%D0%B4%D0%BB%D1%8F+%D0%BF%D0%BE%D1%87%D0%B0%D1%82%D0%BA%D1%96%D0%B2%D1%86%D1%96%D0%B2"
      },
      {
        id: "d0s2",
        title: "2. Understand JSON in 5 minutes",
        desc: "Skim W3Schools' visual JSON example or play with the Interactive Demo in Tab 3 above — it's just labeled boxes.",
        linkText: "JSON 5-min guide ↗",
        url: "https://www.w3schools.com/js/js_json_intro.asp"
      },
      {
        id: "d0s3",
        title: "3. Open the free official n8n Academy",
        desc: "Interactive beginner lessons straight from the n8n team with hands-on exercises and free badges.",
        linkText: "Open n8n Academy ↗",
        url: "https://learn.n8n.io"
      }
    ]
  },
  months: [
    {
      id: 1,
      short: "Month 1",
      title: "Core Integration Mechanics (No AI Yet)",
      badge: "Foundations",
      tone: "blue",
      budget: "$0 (everything free)",
      goal: "Understand how apps pass data to each other, stop fearing JSON and error codes, and build reliable visual workflows in n8n without writing code.",
      whyFirst: "90% of broken \"AI automations\" aren't AI issues — they're broken Webhooks or mismatched JSON fields. Master the plumbing first, then add AI on top.",
      flow: [
        { label: "Website Form", sub: "Tour inquiry", color: "var(--c-blue)" },
        { label: "Webhook (n8n)", sub: "Receives JSON", color: "var(--c-violet)" },
        { label: "If Validation", sub: "Email & dates?", color: "var(--c-orange)" },
        { label: "Google Sheets", sub: "Saves lead", color: "var(--c-green)" },
        { label: "Telegram / Mail", sub: "Instant alert", color: "var(--c-teal)" }
      ],
      project: "\"Tour Lead Capture\" workflow: free web form (Tally or Google Forms) → validate phone & travel dates → save row to Google Sheets/Airtable → send formatted alert to Telegram or email.",
      weeks: [
        {
          id: "m1w1",
          title: "Week 1: How the Web Passes Data + First Steps in n8n",
          summary: "Learn JSON basics and the n8n canvas, and connect your first 3-node visual workflow.",
          topics: [
            "JSON essentials: objects { }, arrays [ ], and key-value pairs",
            "Inside n8n: Triggers (what starts a flow) vs. Action Nodes",
            "Dragging & mapping data fields between nodes",
            "Running n8n: free cloud trial (14 days) or local install on laptop"
          ],
          practice: "Build your first workflow: Schedule Trigger → fetch Barcelona weather from a free API → write today's temperature to Google Sheets.",
          check: "You can read a JSON payload comfortably and map any field from one n8n node into the next.",
          resource: { name: "n8n Academy — Foundations (Lessons 1–3)", url: "https://learn.n8n.io", tag: "Free · EN" }
        },
        {
          id: "m1w2",
          title: "Week 2: Webhooks & APIs Hands-On with Postman",
          summary: "Demystify APIs by sending real requests and learning what HTTP status codes mean.",
          topics: [
            "GET (fetch data) vs. POST (send data)",
            "Webhooks: instant push notifications instead of polling every minute",
            "Authentication basics (API Keys & Bearer tokens)",
            "Status codes: 200 (OK), 400 (bad input), 401 (bad key), 429 (rate limit), 500 (server error)"
          ],
          practice: "Send 3 test requests (GET & POST) in free Postman, then send a custom JSON payload from Postman directly to your n8n Webhook URL.",
          check: "When you see a 401 or 400 error in n8n, you immediately know whether to check your key or your input data.",
          resource: { name: "Postman Academy — API Fundamentals", url: "https://academy.postman.com/", tag: "Free · EN" }
        },
        {
          id: "m1w3",
          title: "Week 3: Logic — Conditions (If/Switch) & Loops",
          summary: "Teach workflows to make decisions: route leads by budget and process lists cleanly.",
          topics: [
            "If (true/false) and Switch (3+ branches, e.g. ES / EN / UA)",
            "Cleaning and renaming fields with Edit Fields (Set)",
            "How n8n processes multiple items automatically vs. Loop Over Items",
            "Using Google Sheets and Airtable as simple operational databases"
          ],
          practice: "Create a sheet with 10 sample travel inquiries: have n8n route budgets > €2000 to a VIP branch and smaller requests to a standard branch.",
          check: "You can build a 3-way routing workflow from scratch without following a video step-by-step.",
          resource: { name: "YouTube UA: n8n for Beginners (Nodes, Logic & Google Sheets)", url: "https://www.youtube.com/results?search_query=n8n+%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D1%8E+%D0%B4%D0%BB%D1%8F+%D0%BF%D0%BE%D1%87%D0%B0%D1%82%D0%BA%D1%96%D0%B2%D1%86%D1%96%D0%B2", tag: "Free · UA" }
        },
        {
          id: "m1w4",
          title: "Week 4: First Complete Mini-Project (Tourism)",
          summary: "Combine everything from Month 1 into one reliable end-to-end business workflow.",
          topics: [
            "Connecting Tally.so or Google Forms to an n8n Webhook",
            "Validation branch: handling missing phone numbers or emails cleanly",
            "Formatting readable Telegram/email alerts with dynamic fields",
            "Testing edge cases (empty fields, weird characters, duplicates)"
          ],
          practice: "Build \"Tour Form → Validation → Spreadsheet → Telegram Alert\" from scratch. Deliberately submit 3 broken forms to verify your error branch catches them.",
          check: "You have a real working automation you can demo on screen and explain node by node.",
          resource: { name: "n8n Academy — Connected Workflows", url: "https://learn.n8n.io", tag: "Free · EN" }
        }
      ],
      courses: [
        { name: "n8n Academy — Foundations & Connected Workflows", tag: "Free · EN", url: "https://learn.n8n.io" },
        { name: "YouTube UA: n8n Beginner Tutorials in Ukrainian", tag: "Free · UA", url: "https://www.youtube.com/results?search_query=n8n+%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D1%8E+%D0%B4%D0%BB%D1%8F+%D0%BF%D0%BE%D1%87%D0%B0%D1%82%D0%BA%D1%96%D0%B2%D1%86%D1%96%D0%B2" },
        { name: "Postman Academy — API Fundamentals", tag: "Free · EN", url: "https://academy.postman.com/" },
        { name: "W3Schools — JSON Introduction", tag: "Free · EN", url: "https://www.w3schools.com/js/js_json_intro.asp" }
      ]
    },
    {
      id: 2,
      short: "Month 2",
      title: "Prompt Engineering for Automations",
      badge: "AI + JSON",
      tone: "violet",
      budget: "$5–10 (API credits) + optional €10–15 Udemy",
      goal: "Connect OpenAI / Gemini / Anthropic APIs inside n8n and force LLMs to return strict JSON instead of unpredictable chat paragraphs.",
      whyFirst: "In chat, AI is a conversationalist. In automation, AI is a structured data processor that must fill exact fields cheaply and reliably.",
      flow: [
        { label: "Email / WhatsApp", sub: "Free text (ES)", color: "var(--c-blue)" },
        { label: "LLM API Node", sub: "Structured JSON", color: "var(--c-violet)" },
        { label: "Classifier", sub: "Booking / Complaint", color: "var(--c-orange)" },
        { label: "Airtable / CRM", sub: "Fields populated", color: "var(--c-green)" },
        { label: "Reply Draft", sub: "Ready in Spanish", color: "var(--c-teal)" }
      ],
      project: "Free-text tour inquiry parser: messy Spanish message arrives → AI extracts destination, dates, adults/kids, budget, category, and language → saves to CRM/table and drafts a reply.",
      weeks: [
        {
          id: "m2w1",
          title: "Week 5: LLM API Keys, Tokens & Spend Limits",
          summary: "Connect OpenAI or Gemini to n8n and learn why processing 1,000 emails can cost under $1.",
          topics: [
            "Creating API keys in OpenAI Platform or Google AI Studio (Gemini)",
            "Mandatory safety step: set a hard monthly spend cap ($5–10)",
            "Tokens, context window, and Temperature (creativity vs. precision)",
            "Model choice: why mini/flash models handle 90% of automation tasks cheaply"
          ],
          practice: "Add your API key to n8n Credentials, set Temperature = 0.1, run 20 test prompts, and inspect actual token spend in your provider dashboard.",
          check: "You know where to monitor API spend and why structured tasks need low temperature.",
          resource: { name: "Udemy: AI Automation with n8n & APIs (Start here!)", url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/", tag: "€10–15 · EN" }
        },
        {
          id: "m2w2",
          title: "Week 6: System Prompts & Structured Outputs (Strict JSON)",
          summary: "Make AI output valid, schema-locked JSON every single time so downstream nodes never crash.",
          topics: [
            "System Prompt (rules & role) vs. User Prompt (incoming customer data)",
            "Delimiters and Few-Shot examples for rock-solid consistency",
            "Using n8n's Structured Output Parser to enforce exact fields",
            "Missing data rule: return null instead of hallucinating dates or prices"
          ],
          practice: "Complete the short free DeepLearning.AI course (skip the Python boilerplate, keep the prompt principles) and build a Structured Output Parser flow in n8n.",
          check: "Across 10 varied customer messages, AI outputs clean JSON 10/10 times with zero extra conversational filler.",
          resource: { name: "DeepLearning.AI — Prompt Engineering (1.5 hrs)", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", tag: "Free · EN" }
        },
        {
          id: "m2w3",
          title: "Week 7: The 3 Core Business AI Patterns",
          summary: "Master Classification, Entity Extraction, and Summarization — 80% of real business value.",
          topics: [
            "Classification: new inquiry / booking change / complaint / spam",
            "Entity Extraction: names, dates, booking IDs, prices",
            "Summarization: condense a 15-email thread into 3 manager bullet points",
            "Auto-detecting customer language and drafting in ES or EN"
          ],
          practice: "Build a Gmail workflow: AI reads an incoming message, tags urgency and category, summarizes it in 2 lines, and saves a Spanish reply draft (without auto-sending!).",
          check: "Your workflow reliably separates complaints from standard inquiries and drafts an appropriate response.",
          resource: { name: "n8n Academy — AI in Practice", url: "https://learn.n8n.io", tag: "Free · EN" }
        },
        {
          id: "m2w4",
          title: "Week 8: Mini-Project \"Spanish Tour Inquiry Parser\"",
          summary: "Stress-test your first AI automation against realistic, messy Spanish customer messages.",
          topics: [
            "Build a 15-message test set (typos, slang, missing dates, mixed languages)",
            "Full pipeline: raw text → JSON extraction → missing-field check → Airtable record",
            "If dates or party size are missing, generate a polite follow-up question in Spanish",
            "Calculate the exact API cost per 100 inquiries"
          ],
          practice: "Run all 15 test messages through your flow, inspect every failure, and refine your System Prompt until all 15 pass cleanly.",
          check: "Your workflow handles messy Spanish tour requests accurately and politely asks for missing details.",
          resource: { name: "Udemy: Hands-on LLM Workflows (A. Oberleiter)", url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/", tag: "€10–15 · EN" }
        }
      ],
      courses: [
        { name: "DeepLearning.AI — Prompt Engineering for Developers", tag: "Free · EN", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/" },
        { name: "Udemy: AI Automation with n8n & APIs (A. Oberleiter)", tag: "€10–15 · EN", url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/" },
        { name: "n8n Academy — AI in Practice", tag: "Free · EN", url: "https://learn.n8n.io" }
      ]
    },
    {
      id: 3,
      short: "Month 3",
      title: "Knowledge Bases (RAG) & Agent Memory",
      badge: "RAG + Memory",
      tone: "orange",
      budget: "$5–10 API + $0 Supabase Free",
      goal: "Build an AI consultant that answers strictly from company price sheets and policies, remembers conversation context, and never invents fake discounts.",
      whyFirst: "Hallucinations are the #1 reason businesses hesitate to use AI. RAG (Retrieval-Augmented Generation) is one of the highest-demand commercial automation skills.",
      flow: [
        { label: "PDFs / Price Lists", sub: "Chunking", color: "var(--c-blue)" },
        { label: "Supabase pgvector", sub: "Vector Store", color: "var(--c-violet)" },
        { label: "Customer Question", sub: "+ Chat Memory", color: "var(--c-orange)" },
        { label: "AI Agent (n8n)", sub: "Retrieves facts", color: "var(--c-teal)" },
        { label: "Grounded Reply", sub: "Policy-compliant", color: "var(--c-green)" }
      ],
      project: "Travel agency / hotel RAG bot in Spanish: PDFs with tours, check-in rules, and cancellation policies loaded into Supabase. Answers strictly from docs, remembers context, and escalates edge cases to a human.",
      weeks: [
        {
          id: "m3w1",
          title: "Week 9: How RAG Works (Zero Math Required)",
          summary: "Understand how a bot searches private PDFs by meaning rather than exact keywords.",
          topics: [
            "Chunking: splitting long documents into overlapping bite-sized paragraphs",
            "Embeddings: turning text meaning into searchable coordinates",
            "Creating a free Supabase project and enabling pgvector",
            "Why semantic search beats Ctrl+F for customer support"
          ],
          practice: "Create a free Supabase account, run the starter pgvector setup table from Supabase docs, and connect Supabase credentials inside n8n.",
          check: "You can explain in 60 seconds to a non-technical business owner why a RAG bot doesn't make up prices.",
          resource: { name: "Supabase AI & pgvector Quickstart", url: "https://supabase.com/docs/guides/ai", tag: "Free · EN" }
        },
        {
          id: "m3w2",
          title: "Week 10: Auto-Indexing Company Price Sheets into Supabase",
          summary: "Build an ingestion workflow that automatically updates the bot's knowledge whenever a PDF lands in Google Drive.",
          topics: [
            "Google Drive Trigger (new or updated files in a folder)",
            "Extracting text from PDFs and Google Docs in n8n",
            "Default Data Loader + Recursive Character Text Splitter nodes",
            "Upserting embeddings into Supabase Vector Store"
          ],
          practice: "Create 2–3 short Spanish PDFs (tour prices, check-in rules, cancellation policy) and automate loading them into Supabase from Google Drive.",
          check: "Dropping a new PDF into Google Drive populates searchable chunks in Supabase within 15 seconds.",
          resource: { name: "YouTube EN: n8n + Supabase RAG Step-by-Step", url: "https://www.youtube.com/results?search_query=n8n+supabase+rag+ai+agent+tutorial+beginners", tag: "Free · EN" }
        },
        {
          id: "m3w3",
          title: "Week 11: AI Agent + Conversational Memory",
          summary: "Build a conversational agent that remembers prior messages and decides when to search your knowledge base.",
          topics: [
            "n8n AI Agent node: Brain (LLM) + Memory + Tools",
            "Connecting Supabase Vector Store as an Agent Tool",
            "Session-based Chat Memory (Window Buffer / Postgres)",
            "Capping memory window (e.g., last 10 messages) to control token cost"
          ],
          practice: "Connect n8n's built-in chat (or a Telegram test bot) to your AI Agent and run a 6-turn conversation with follow-up questions (\"How much would that be for 2 people?\").",
          check: "The bot remembers which tour you asked about 3 messages ago and pulls the right price from your PDF.",
          resource: { name: "Udemy: RAG & AI Agents Modules (A. Oberleiter)", url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/", tag: "€10–15 · EN" }
        },
        {
          id: "m3w4",
          title: "Week 12: Anti-Hallucination Testing + Mini-Project",
          summary: "Try to break your own bot with tricky questions and teach it to escalate gracefully to a human.",
          topics: [
            "Strict grounding rules in System Prompt (\"answer ONLY from retrieved context\")",
            "Human handoff trigger: notify a manager when info isn't in the docs",
            "Natural Spanish hospitality tone (helpful, concise, non-robotic)",
            "15-question red-team test (fake discounts, unlisted tours, policy loopholes)"
          ],
          practice: "Try to trick your bot into giving a 50% discount or quoting a non-existent tour. Tighten the prompt until it passes all 15 tests honestly.",
          check: "Your bot answers policy/price questions accurately and cleanly hands off unknown requests.",
          resource: { name: "freeCodeCamp — n8n AI Agents & RAG", url: "https://www.youtube.com/results?search_query=freeCodeCamp+n8n+course+for+beginners", tag: "Free · EN" }
        }
      ],
      courses: [
        { name: "Udemy: RAG & AI Agents Sections (A. Oberleiter)", tag: "€10–15 · EN", url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/" },
        { name: "YouTube UA: No-Code AI Agents in n8n (Ukrainian)", tag: "Free · UA", url: "https://www.youtube.com/results?search_query=n8n+AI+%D0%B0%D0%B3%D0%B5%D0%BD%D1%82%D0%B8+%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D1%8E" },
        { name: "Supabase AI & pgvector Quickstart", tag: "Free · EN", url: "https://supabase.com/docs/guides/ai" }
      ]
    },
    {
      id: 4,
      short: "Month 4",
      title: "Reliability, Mini-Code & Spain Track",
      badge: "Pick Track",
      tone: "teal",
      budget: "€4–6 VPS + $5–10 API",
      goal: "Host n8n 24/7 on a cheap VPS, add error handling, tweak short AI-written JS snippets, and specialize for the Spanish market (Track A or Track B).",
      whyFirst: "This is the leap from hobbyist to hireable specialist: workflows run 24/7, alert you on failures, and integrate with the exact platforms Spanish employers and SMEs use.",
      flow: [
        { label: "VPS (n8n 24/7)", sub: "Always-on server", color: "var(--c-blue)" },
        { label: "Code Node (JS)", sub: "AI-assisted", color: "var(--c-violet)" },
        { label: "Error Workflow", sub: "Retry + Alert", color: "var(--c-amber)" },
        { label: "Track A or B", sub: "Power / WhatsApp", color: "var(--c-teal)" },
        { label: "Production Flow", sub: "Business-grade", color: "var(--c-green)" }
      ],
      project: "Self-hosted n8n on a VPS with global error alerts + first production-style workflow in your chosen Spain track (Microsoft Power Automate OR WhatsApp Business + HubSpot/Pipedrive/Holded).",
      tracks: {
        A: {
          title: "Track A — Salaried Jobs / Consulting (Microsoft Power Platform)",
          desc: "Best if targeting a full-time remote/hybrid contract at a Spanish company or consultancy. Demand for Junior Power Platform specialists in Spain is steady, and n8n workflow logic transfers in 1–2 weeks.",
          roles: "Target roles: Junior Power Platform Consultant, Automation Specialist, Digital Operations.",
          tip: "Microsoft Learn's official PL-900 path is 100% free in English (and includes a built-in language switcher on the page)."
        },
        B: {
          title: "Track B — Local Spanish SMBs / Tourism / Freelance (WhatsApp + CRM)",
          desc: "Best to leverage a tourism, hospitality, or service background in Spain (where WhatsApp dominates customer communication). Fastest path to paid pilot projects or AI/CRM Operations roles.",
          roles: "Target roles/projects: AI Operations Specialist, CRM Automation Specialist, tourism SME implementations.",
          tip: "Focus on WhatsApp Business API + CRMs popular in Spain: HubSpot (free tier), Pipedrive, or Holded."
        }
      },
      weeks: [
        {
          id: "m4w1",
          title: "Week 13: Cheap 24/7 VPS + Error Handling",
          summary: "Your automations stay live even when your laptop is closed and notify you if anything fails.",
          topics: [
            "Renting a budget VPS (€4–6/mo, 2 vCPU / 4 GB RAM — e.g. Hostinger 1-click n8n or Hetzner)",
            "HTTPS setup + backing up workflows as JSON exports",
            "Retry On Fail for flaky external APIs",
            "Global Error Workflow sending instant Telegram alerts with the failed node name"
          ],
          practice: "Deploy n8n on a VPS, import your Month 1–3 flows, and intentionally break one node to verify your Telegram alert fires.",
          check: "Close your laptop, message your bot from your phone, and get an answer in under 3 seconds.",
          resource: { name: "YouTube EN: Self-Host n8n on a Budget VPS Step-by-Step", url: "https://www.youtube.com/results?search_query=self+host+n8n+vps+hetzner+hostinger+step+by+step", tag: "Free · EN" }
        },
        {
          id: "m4w2",
          title: "Week 14: Minimal JavaScript in n8n (with AI Help)",
          summary: "Skip textbook coding — learn to read and adapt 10-line AI-generated JS snippets for data cleanup.",
          topics: [
            "When to use the Code node (phone cleanup, counting nights, date formatting)",
            "How to feed sample JSON to ChatGPT so it writes bug-free n8n code",
            "Reading basics: variables, if statements, arrays (verify what AI wrote)",
            "Security hygiene: never hardcode API keys inside code or prompts"
          ],
          practice: "Use ChatGPT to create 3 Code-node snippets: 1) normalize Spanish phone numbers to +34..., 2) calculate nights between check_in and check_out, 3) strip HTML/emojis from text.",
          check: "You're comfortable dropping in a short JS snippet with AI help whenever built-in nodes aren't enough.",
          resource: { name: "n8n Docs — Code Node Guide", url: "https://docs.n8n.io/code/code-node/", tag: "Free · EN" }
        },
        {
          id: "m4w3",
          title: "Week 15: Dive Into Your Chosen Spain Track (A or B)",
          summary: "Connect your automation fundamentals to the platforms Spanish companies actually run on.",
          topics: [
            "Track A: Microsoft Power Platform (Power Automate, Copilot Studio, M365 connectors)",
            "Track B: WhatsApp Business API architecture + free HubSpot CRM",
            "Understanding business sales pipelines (Leads → Deals → Tasks)",
            "Spanish GDPR basics (never expose customer PII in public logs)"
          ],
          practice: "Track A: finish the first PL-900 modules on Microsoft Learn and build a test Cloud Flow. Track B: create a free HubSpot tourism pipeline and connect it to n8n.",
          check: "You can navigate your chosen track's core tools and explain how they fit a company's operations.",
          resource: { name: "Microsoft Learn — PL-900 Power Platform Fundamentals", url: "https://learn.microsoft.com/en-us/training/paths/power-platform-fundamentals/", tag: "Free · EN" }
        },
        {
          id: "m4w4",
          title: "Week 16: Track Integration + Safety Audit",
          summary: "Build a real-world localized integration and harden it against duplicates, spam, and runaway costs.",
          topics: [
            "End-to-end flow: incoming inquiry → AI parsing → CRM (HubSpot/Holded) or SharePoint/Teams",
            "Deduplication check before creating new CRM contacts",
            "Loop & spam protection + LLM spend alerts",
            "Clean workflow documentation with Sticky Notes directly on the n8n canvas"
          ],
          practice: "Add clear Spanish Sticky Notes explaining each section of your workflow, add duplicate contact detection, and test 20 rapid requests.",
          check: "Your workflow is clean, readable by another human, never duplicates CRM records, and stays cost-capped.",
          resource: { name: "HubSpot Academy — Free CRM & Operations Courses", url: "https://academy.hubspot.com/", tag: "Free · EN" }
        }
      ],
      courses: [
        { name: "Track A: Microsoft Learn — PL-900 Power Platform", tag: "Free · EN", url: "https://learn.microsoft.com/en-us/training/paths/power-platform-fundamentals/" },
        { name: "Track B: HubSpot Academy — CRM & Ops", tag: "Free · EN", url: "https://academy.hubspot.com/" },
        { name: "n8n Docs — Code Node & Error Handling", tag: "Free · EN", url: "https://docs.n8n.io/code/code-node/" }
      ]
    },
    {
      id: 5,
      short: "Month 5",
      title: "Spanish Portfolio (Tourism & Services)",
      badge: "Portfolio",
      tone: "green",
      budget: "~€10–15 / mo",
      goal: "Ship 2–3 polished Spanish case studies with 2–3 minute video demos that prove clear business ROI to employers and clients.",
      whyFirst: "Without prior IT job titles, a crisp 2-minute Spanish Loom demo of a working hotel/tourism AI agent outperforms any certificate.",
      flow: [
        { label: "Case 1: Leads", sub: "WhatsApp → CRM", color: "var(--c-blue)" },
        { label: "Case 2: RAG Bot", sub: "Prices → Reply", color: "var(--c-violet)" },
        { label: "Case 3: Ops", sub: "Email / Reviews", color: "var(--c-orange)" },
        { label: "Loom Demos", sub: "2–3 min in ES", color: "var(--c-teal)" },
        { label: "Notion Portfolio", sub: "Public showcase", color: "var(--c-green)" }
      ],
      project: "Public Notion portfolio page (Spanish + concise English mirror) showcasing 3 complete cases: business problem, architecture screenshot, hours saved, and a 2–3 minute Loom demo each.",
      weeks: [
        {
          id: "m5w1",
          title: "Week 17: Case #1 — Tour Lead Funnel (WhatsApp/Web → CRM)",
          summary: "Polish your flagship tourism case study from message intake to CRM card.",
          topics: [
            "Entry channel: Spanish web form or WhatsApp test message",
            "Structured JSON extraction + priority scoring",
            "Deduplicated Contact + Deal creation in HubSpot/Airtable",
            "Instant Spanish confirmation + concise manager brief"
          ],
          practice: "Polish Case #1 until it runs cleanly end-to-end and prepare a clean demo dataset.",
          check: "Message-to-CRM takes under 10 seconds with zero manual copy-pasting.",
          resource: { name: "Loom — Free Screen Recording", url: "https://www.loom.com/", tag: "Free" }
        },
        {
          id: "m5w2",
          title: "Week 18: Case #2 — 24/7 Hospitality RAG Concierge",
          summary: "Package your grounded knowledge-base bot for a hotel, rental, or tour operator.",
          topics: [
            "Realistic Spanish docs (check-in, transfers, tours, parking, cancellation terms)",
            "Chat memory + seamless ES/EN language handling",
            "Automatic human escalation for complaints or custom requests",
            "Live \"wow\" moment: upload a new price PDF → bot knows it immediately"
          ],
          practice: "Rehearse a live 2-minute walkthrough covering a pricing query, a follow-up question, and a trick question.",
          check: "Natural Spanish replies, zero hallucinations, smooth escalation.",
          resource: { name: "Supabase Dashboard (Verify vector data)", url: "https://supabase.com/", tag: "Free" }
        },
        {
          id: "m5w3",
          title: "Week 19: Case #3 — Operations (Email/Reviews or Power Automate)",
          summary: "Add a back-office operations workflow to show range beyond chatbots.",
          topics: [
            "Track B: Auto-classify emails/reviews → create HubSpot/Holded task → draft Spanish reply + urgent complaint alert",
            "Track A: Approval/intake automation in Microsoft Power Automate + Teams",
            "Error-handling demo (show how failures are caught)",
            "Simple ROI calculation (hours saved per week)"
          ],
          practice: "Build Case #3 and write the ROI math (e.g., 40 emails/day × 3 min = 2 hours/day saved).",
          check: "You have 3 complementary cases (leads, knowledge bot, internal ops).",
          resource: { name: "Notion — Portfolio Page Builder", url: "https://www.notion.so/", tag: "Free" }
        },
        {
          id: "m5w4",
          title: "Week 20: Record 3 Loom Demos + Publish Portfolio",
          summary: "Turn technical workflows into a clear, business-friendly showcase.",
          topics: [
            "2–3 min video formula (Spanish): 20s problem → 90s live run → 30s n8n view → 20s ROI",
            "Clear audio, calm pace, plain business language (no jargon dumps)",
            "Assemble public Notion portfolio with embedded demos & contact links",
            "Verify mobile readability for recruiters opening on their phone"
          ],
          practice: "Record all 3 Loom videos, publish Notion, and ask 2 friends if they grasp the value in under 60 seconds.",
          check: "You have one clean portfolio URL ready to attach to job applications and outreach.",
          resource: { name: "Loom — Quick Demo Recording", url: "https://www.loom.com/", tag: "Free" }
        }
      ],
      courses: [
        { name: "Loom (2–3 min video demos)", tag: "Free", url: "https://www.loom.com/" },
        { name: "Notion (public portfolio page)", tag: "Free", url: "https://www.notion.so/" }
      ]
    },
    {
      id: 6,
      short: "Month 6",
      title: "First Real Implementation & Spain Market Launch",
      badge: "Career Launch",
      tone: "green",
      budget: "~€10–15 / mo",
      goal: "Implement at least 1 real workflow for a friendly business, update LinkedIn/CV for Spain, and run focused applications for remote roles or first clients.",
      whyFirst: "One real bullet point — \"Automated lead intake for a Spanish travel agency, saving 6 hrs/week\" — puts you ahead of 95% of course-only applicants.",
      flow: [
        { label: "Warm Contact", sub: "Pilot workflow", color: "var(--c-blue)" },
        { label: "Real Case Study", sub: "Metrics + Review", color: "var(--c-violet)" },
        { label: "LinkedIn (ES/EN)", sub: "Positioning", color: "var(--c-orange)" },
        { label: "Applications", sub: "InfoJobs / LinkedIn", color: "var(--c-teal)" },
        { label: "First Offer / Client", sub: "Remote 2027", color: "var(--c-green)" }
      ],
      project: "1 live pilot implementation for a real tourism/service contact + Spanish LinkedIn/CV + 20–30 targeted applications with video demos attached.",
      weeks: [
        {
          id: "m6w1",
          title: "Week 21: Land 1 Pilot Business (Tourism Network)",
          summary: "Get real-world proof through warm contacts instead of cold spamming strangers.",
          topics: [
            "List 10 contacts in Spanish tourism, rentals, guides, hospitality, or local services",
            "Simple offer in Spanish: \"I'll automate 1 repetitive task free/low-cost in exchange for a testimonial and case study\"",
            "20-min discovery chat: find their most repetitive daily bottleneck",
            "Agree on one small, measurable 1-week deliverable"
          ],
          practice: "Message 5–10 warm contacts with a friendly note and your 2-min Case #1 video.",
          check: "One real business agrees to test your automation on their workflow.",
          resource: { name: "LinkedIn Spain — Warm Networking", url: "https://www.linkedin.com/", tag: "ES / EN" }
        },
        {
          id: "m6w2",
          title: "Week 22: Deploy Pilot & Collect Metrics",
          summary: "Ship your automation into real life, smooth out edge cases, and measure time saved.",
          topics: [
            "Launch with human-in-the-loop review first so nothing goes wrong",
            "Monitor 5–7 days of real traffic and fix real-world surprises",
            "Record a 3-min handoff video showing staff how to use it",
            "Request a short LinkedIn recommendation + 2–3 concrete metrics"
          ],
          practice: "Feature this real pilot at the very top of your Notion portfolio (anonymize client name if requested).",
          check: "You have real production experience, a genuine testimonial, and client communication proof.",
          resource: { name: "Notion — Add Real Pilot Case", url: "https://www.notion.so/", tag: "Free" }
        },
        {
          id: "m6w3",
          title: "Week 23: LinkedIn & CV Repositioning for Spain",
          summary: "Frame your tourism background as an operational advantage, not an unrelated past.",
          topics: [
            "LinkedIn Headline (ES): \"AI Automation & Operations Specialist | n8n, APIs, CRM, RAG | Tourism & Service Ops\"",
            "1-page Spanish CV (+ English copy): put Projects & Real Pilot above past roles",
            "Link your Notion portfolio and Loom demos right at the top",
            "Prepare a clear 5-minute Spanish pitch for screening calls"
          ],
          practice: "Update LinkedIn, add verified badges (n8n, Postman, MS Learn), and publish 1 concise Spanish post with a demo clip.",
          check: "A recruiter can see what you build and watch a live demo within 15 seconds.",
          resource: { name: "InfoJobs Spain (Check target keywords)", url: "https://www.infojobs.net/", tag: "Jobs · ES" }
        },
        {
          id: "m6w4",
          title: "Week 24: Consistent Market Launch (Jobs + Projects)",
          summary: "Run a calm, focused application rhythm targeting Spanish remote roles where competition is far lower.",
          topics: [
            "Search keywords: Automation Specialist, AI Operations, No-Code/Low-Code, CRM Operations, Power Platform Junior",
            "Spain boards: LinkedIn (Spain + Remote), InfoJobs, Tecnoempleo",
            "Short 4-sentence Spanish cover message + link to your 2-min video demo",
            "Optional parallel track: freelance setups for tourism/hospitality SMEs (register autónomo once paid demand is consistent)"
          ],
          practice: "Send 15–20 high-quality tailored applications and track them cleanly (bonus: automate your tracker in n8n!).",
          check: "You're confidently running Spanish screening interviews, showing live builds, and closing in on your first offer or clients.",
          resource: { name: "Tecnoempleo (Spain IT Jobs · Remote Filter)", url: "https://www.tecnoempleo.com/", tag: "Jobs · ES" }
        }
      ],
      courses: [
        { name: "InfoJobs Spain (Local Spain Market)", tag: "Jobs · ES", url: "https://www.infojobs.net/" },
        { name: "Tecnoempleo (Spain Tech Jobs · Remote)", tag: "Jobs · ES", url: "https://www.tecnoempleo.com/" },
        { name: "LinkedIn Jobs — Spain Remote", tag: "Jobs · ES/EN", url: "https://www.linkedin.com/jobs/" }
      ]
    }
  ],
  courses: [
    {
      title: "n8n Academy (Official Courses)",
      provider: "n8n.io",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN (simple text)",
      month: "Months 1–3",
      desc: "Best no-fluff starting point: official interactive modules (Foundations, Connected Workflows, AI in Practice) with hands-on exercises inside n8n and verifiable badges.",
      tip: "Very easy to read with Chrome's built-in page translator if English is basic.",
      url: "https://learn.n8n.io"
    },
    {
      title: "AI Automation: Build LLM Apps & AI-Agents with n8n & APIs",
      provider: "Udemy · Arnold Oberleiter",
      cost: "paid",
      costLabel: "~€10–15 (on sale)",
      lang: "en",
      langLabel: "EN + EN/UA subs",
      month: "Months 2–4",
      desc: "High-impact hands-on video course (~14.5h, ~4.6★): n8n, APIs, OpenAI, Claude, RAG, MCP, AI Agents, and real business pipelines (Gmail, Airtable, knowledge bases).",
      tip: "Only buy during Udemy's regular €10–15 sales and turn on English captions if helpful. Start in Month 2.",
      url: "https://www.udemy.com/course/ai-automation-build-llm-apps-ai-agents-with-n8n-apis/"
    },
    {
      title: "YouTube in Ukrainian: n8n & AI Agents from Scratch",
      provider: "YouTube · Ukrainian Creators",
      cost: "free",
      costLabel: "100% Free",
      lang: "ua",
      langLabel: "UA (Ukrainian)",
      month: "Months 1–4",
      desc: "Step-by-step tutorials in Ukrainian covering the n8n editor, JSON, Expressions, ChatGPT/Claude connections, Telegram bots, Google Sheets, and no-code AI Agents.",
      tip: "Great zero-friction starting point in native Ukrainian before switching to English docs.",
      url: "https://www.youtube.com/results?search_query=n8n+%D1%83%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D1%8E+%D0%B4%D0%BB%D1%8F+%D0%BF%D0%BE%D1%87%D0%B0%D1%82%D0%BA%D1%96%D0%B2%D1%86%D1%96%D0%B2"
    },
    {
      title: "Postman Academy — API Fundamentals",
      provider: "Postman",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN",
      month: "Month 1",
      desc: "Interactive playground that removes all fear of APIs: GET/POST requests, reading JSON responses, auth tokens, and HTTP status codes.",
      tip: "Includes a free official badge you can showcase on LinkedIn.",
      url: "https://academy.postman.com/"
    },
    {
      title: "ChatGPT Prompt Engineering for Developers",
      provider: "DeepLearning.AI (Andrew Ng + OpenAI)",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN + EN subs",
      month: "Month 2",
      desc: "Classic 1.5-hour short course: writing reliable system prompts, forcing strict JSON outputs, classifying, and extracting data without hallucinations.",
      tip: "Ignore the word \"Developers\" — skip the Python wrapper and apply the exact prompt techniques directly in n8n.",
      url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"
    },
    {
      title: "Microsoft Learn: PL-900 Power Platform Fundamentals",
      provider: "Microsoft Learn (Official)",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN (official)",
      month: "Month 4 (Track A)",
      desc: "Official Microsoft learning path covering Power Automate, Copilot Studio, and Dataverse. Top entry path into enterprises and consultancies.",
      tip: "Power Automate logic mirrors n8n closely — after 3 months of n8n, it clicks fast.",
      url: "https://learn.microsoft.com/en-us/training/paths/power-platform-fundamentals/"
    },
    {
      title: "freeCodeCamp — n8n Course for Beginners",
      provider: "freeCodeCamp (YouTube)",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN + auto UA subs",
      month: "Months 1–3",
      desc: "Full-length ad-free video course covering n8n fundamentals, REST APIs, OAuth2, and building AI agents from scratch.",
      tip: "Excellent 100% free alternative or companion to the Udemy course.",
      url: "https://www.youtube.com/results?search_query=freeCodeCamp+n8n+course+for+beginners"
    },
    {
      title: "HubSpot Academy (CRM & Service Ops)",
      provider: "HubSpot",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN (official)",
      month: "Month 4 (Track B)",
      desc: "Free courses explaining CRM pipelines, leads, deals, and customer service automation for small and mid-sized businesses.",
      tip: "Helps you speak business owners' language (sales & retention), not just tech jargon.",
      url: "https://academy.hubspot.com/"
    },
    {
      title: "Supabase AI & pgvector Documentation",
      provider: "Supabase",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN",
      month: "Month 3",
      desc: "Practical guide to storing company PDFs and running semantic vector search (RAG) on Supabase's generous free tier.",
      tip: "Pair with n8n's built-in Supabase Vector Store node — no manual backend coding needed.",
      url: "https://supabase.com/docs/guides/ai"
    },
    {
      title: "W3Schools — JSON Introduction",
      provider: "W3Schools",
      cost: "free",
      costLabel: "100% Free",
      lang: "en",
      langLabel: "EN (minimal text)",
      month: "Month 1",
      desc: "30-minute visual cheat sheet covering objects { }, arrays [ ], and key-value pairs. Removes data-format anxiety on Day 1.",
      tip: "Do this on Day 0 or Day 1 for an instant confidence boost.",
      url: "https://www.w3schools.com/js/js_json_intro.asp"
    }
  ],
  demoCases: [
    {
      btnLabel: "Case 1: Tenerife Holiday Quote",
      input: "«¡Hola! Somos 2 adultos y 1 niño de 6 años. Queremos ir a Tenerife del 14 al 20 de agosto, hotel con media pensión cerca de la playa. Presupuesto máximo 2200€. ¡Gracias!»",
      json: `{
  "intent": "new_quote",
  "destination": "Tenerife",
  "check_in": "2027-08-14",
  "check_out": "2027-08-20",
  "adults": 2,
  "children": 1,
  "board": "half_board",
  "budget_eur": 2200,
  "language": "es",
  "priority": "high"
}`,
      actions: [
        "New CRM lead created automatically in HubSpot / Airtable with every field populated.",
        "If condition: budget ≥ €2000 → tagged as High Priority / VIP.",
        "Customer gets a warm Spanish reply in 5 seconds: «¡Gracias! Ya estamos preparando opciones en Tenerife...»."
      ]
    },
    {
      btnLabel: "Case 2: Urgent Transfer Change",
      input: "«Buenas tardes, tengo la reserva #TR-4821 para el viernes pero mi vuelo se retrasó y quiero cambiar el traslado del aeropuerto a las 22:30. Urgente por favor.»",
      json: `{
  "intent": "booking_change",
  "booking_id": "TR-4821",
  "service": "airport_transfer",
  "requested_time": "22:30",
  "urgency": "urgent",
  "sentiment": "anxious",
  "language": "es"
}`,
      actions: [
        "Switch condition: intent = \"booking_change\" + urgency = \"urgent\".",
        "Instant high-priority Telegram alert sent to the ops manager with booking #TR-4821.",
        "Bot does NOT promise the change on its own — reassures the guest a human is handling it right now."
      ]
    },
    {
      btnLabel: "Case 3: Group Wine Tour (EN)",
      input: "«Hi! Do you organize private wine tours in Rioja for a group of 12 people in October? Also is wheelchair access possible?»",
      json: `{
  "intent": "group_inquiry",
  "destination": "La Rioja",
  "activity": "private_wine_tour",
  "group_size": 12,
  "month": "October",
  "special_needs": ["wheelchair_access"],
  "language": "en"
}`,
      actions: [
        "Supabase RAG searches internal PDF \"La Rioja Tours — Accessibility Guide\".",
        "Drafts an accurate English reply listing verified wheelchair-accessible wineries.",
        "Routes the 12-person inquiry directly to the group-bookings specialist."
      ]
    }
  ],
  aiPrompts: [
    {
      title: "1. Translate an n8n error into plain English",
      badge: "Month 1+",
      tone: "blue",
      prompt: "I'm a complete beginner learning AI automation with no technical background. I got this error in n8n: [paste error text]. Explain in plain language (no heavy IT jargon) what went wrong, and give me a 1-2-3 step list of what to click to fix it."
    },
    {
      title: "2. Write a tiny JS snippet for the n8n Code Node",
      badge: "Month 4",
      tone: "violet",
      prompt: "I need a short JavaScript snippet for the n8n Code node (Run Once for Each Item mode). Here is my sample input JSON: [paste JSON]. I need to: [describe task, e.g., calculate nights between check_in and check_out]. Keep it super simple and explain every line."
    },
    {
      title: "3. Build a rock-solid strict JSON System Prompt",
      badge: "Month 2",
      tone: "orange",
      prompt: "Help me write a System Prompt for an LLM inside n8n. Incoming messages are casual Spanish travel inquiries. Extract these fields into strict JSON: [list fields]. If a field is missing from the message, return null and never guess."
    },
    {
      title: "4. Red-team a RAG bot against hallucinations",
      badge: "Month 3",
      tone: "green",
      prompt: "Review my System Prompt for a Spanish travel agency RAG bot: [paste prompt]. Give me 5 tricky Spanish customer questions that might trick the bot into inventing prices or promises, and tell me what guardrails to add."
    }
  ],
  glossary: [
    { term: "JSON", badge: "Month 1", tone: "blue", analogy: "A standardized hotel guest registration card", explain: "A structured text format where every fact sits in a labeled box: {\"name\": \"Carlos\", \"nights\": 5}, so apps never misunderstand each other." },
    { term: "API", badge: "Month 1", tone: "blue", analogy: "The waiter between a guest and the kitchen", explain: "A clear set of rules letting one app (like n8n) request data or actions from another (Google Sheets, WhatsApp, CRM, OpenAI)." },
    { term: "Webhook", badge: "Month 1", tone: "blue", analogy: "Front-desk bell ringing the instant a guest arrives", explain: "Instead of checking every minute for new inquiries, your website instantly pings n8n the exact second someone clicks Submit." },
    { term: "HTTP 200 / 401 / 429 / 500", badge: "Month 1", tone: "blue", analogy: "Quick status replies from reception", explain: "200 = all good; 400 = form filled wrong; 401 = wrong key/password; 429 = too many requests too fast; 500 = temporary issue on the other service." },
    { term: "n8n (Workflow)", badge: "Month 1", tone: "blue", analogy: "LEGO blocks for business processes", explain: "A visual canvas where you connect blocks (nodes): trigger → check condition → AI step → save to sheet → send message." },
    { term: "Structured Output", badge: "Month 2", tone: "violet", analogy: "Filling out a form instead of writing an essay", explain: "Forcing an AI model to reply in strict JSON fields so the next step in your automation never breaks." },
    { term: "Tokens", badge: "Month 2", tone: "violet", analogy: "Roaming minutes meter", explain: "Word chunks that AI APIs bill by (~1,000 tokens ≈ 1.5 pages of text — fractions of a cent on mini/flash models)." },
    { term: "RAG (Knowledge Base)", badge: "Month 3", tone: "orange", analogy: "The up-to-date price binder on an agent's desk", explain: "Before replying, your system looks up the relevant paragraph from company PDFs/sheets and instructs AI: \"Answer ONLY using this.\"" },
    { term: "Vector DB (Supabase)", badge: "Month 3", tone: "orange", analogy: "A smart librarian who searches by meaning", explain: "Finds answers by intent rather than exact words: guest asks \"can I bring my dog?\" → retrieves \"Pets up to 10 kg allowed.\"" },
    { term: "VPS (24/7 Server)", badge: "Month 4", tone: "teal", analogy: "A rented mini-computer in the cloud", explain: "A €4–6/mo always-on machine so your n8n workflows and WhatsApp bots keep running even when your laptop is shut." }
  ],
  practice: {
    routineTitle: "Ideal Daily Study Rhythm (90–120 Minutes)",
    routineSub: "Golden rule for beginners: 70% hands-on clicking, 30% watching/reading. Passive video-bingeing fades within a week.",
    routineSteps: [
      { badge: "Step 1 · 25 min", tone: "blue", role: "Theory", title: "One focused lesson", desc: "Watch 1 video section or read 1 n8n Academy module. If an English term feels fuzzy, ask ChatGPT to explain it with a tourism example." },
      { badge: "Step 2 · 55–75 min", tone: "green", role: "Hands-On", title: "Rebuild & customize", desc: "Build the workflow yourself in n8n, then tweak 1 detail (e.g., replace English dummy text with a real Spanish holiday inquiry)." },
      { badge: "Step 3 · 15 min", tone: "orange", role: "Retention", title: "Mini error log", desc: "Jot down 3 lines in Notion/Notes: what worked, what error popped up (401/400), and how you solved it. In 3 months it becomes your personal playbook." }
    ],
    hardwareTitle: "Starter Laptop Checklist",
    hardwareSub: "No dedicated GPU needed (AI runs in the cloud via APIs). RAM is what matters most.",
    hardwareSpecs: [
      { tag: "RAM", tone: "green", text: "16 GB mandatory (8 GB chokes with browser tabs, n8n, and Docker)." },
      { tag: "CPU", tone: "blue", text: "Ryzen 5/7, Intel Core i5 (11th–12th gen+), or MacBook Air M1 (16 GB)." },
      { tag: "SSD", tone: "violet", text: "256–512 GB NVMe SSD, 14–15.6\" Full HD IPS display." },
      { tag: "Used", tone: "orange", text: "Great budget picks in Spain (BackMarket / Wallapop): Lenovo ThinkPad T14, Dell Latitude 5420+, HP EliteBook 840." }
    ],
    budgetTitle: "Realistic 6-Month Cost Breakdown",
    budgetSub: "Month 1 costs $0 (local n8n or trial + Google Sheets + free courses).",
    budgetRows: [
      { title: "Courses (n8n Academy, YouTube, MS Learn, Postman)", sub: "Optional +1 Udemy course on sale", price: "€0–€15", highlight: true },
      { title: "LLM API Credits (OpenAI / Gemini / Anthropic)", sub: "Mini / flash models cost pennies for testing", price: "$5–10 / mo", highlight: false },
      { title: "Budget VPS (Hetzner / Hostinger · 2 vCPU / 4 GB)", sub: "Needed from Month 4 for 24/7 portfolio bots", price: "€4–6 / mo", highlight: false }
    ],
    budgetTotalLabel: "Total for all 6 months (excluding laptop):",
    budgetTotalValue: "~€45–€85",
    portfolioTitle: "3 Spanish Portfolio Blueprints (Months 5–6)",
    portfolioSub: "Record a 2–3 min Spanish Loom demo for each: business problem → live run → workflow view → time saved.",
    portfolioCases: [
      { badge: "Case 1 · Lead Gen", tone: "blue", title: "Asistente de Presupuestos Turísticos", desc: "Customer fills a form or messages on WhatsApp in Spanish. AI extracts dates, guests, budget, and destination (JSON), validates missing info, logs the lead in HubSpot/Airtable, and sends a manager brief + warm reply.", stack: "n8n · Webhook · LLM JSON · CRM" },
      { badge: "Case 2 · Knowledge (RAG)", tone: "violet", title: "24/7 Hotel / Rental RAG Concierge", desc: "Supabase stores PDFs with check-in rules, transfers, tours, parking, and prices. Bot answers strictly from those docs in ES/EN, remembers the chat, and hands off edge cases to staff.", stack: "n8n · Supabase pgvector · RAG · Memory" },
      { badge: "Case 3 · Operations", tone: "orange", title: "Email & Guest Review Triage", desc: "Reads incoming emails/reviews automatically, classifies sentiment (positive / complaint / change), creates a CRM/Holded task, drafts a Spanish reply, and fires an urgent alert on complaints.", stack: "Gmail · AI Classifier · Error Handling · CRM" }
    ],
    pitfallsTitle: "5 Classic Beginner Traps to Avoid",
    pitfalls: [
      { title: "1. Skip €500–2,000 \"AI Bootcamps\"", desc: "Everything you need for n8n, APIs, RAG, and Power Platform is free in official academies and on YouTube." },
      { title: "2. Don't grind textbook Python from scratch", desc: "You don't need to write apps from a blank file. In Month 4 you'll learn to read and tweak tiny AI-assisted JS snippets." },
      { title: "3. Don't jump straight to AI Agents in Week 1", desc: "Without JSON, Webhooks, and If/Else fundamentals, agents will break and feel mysteriously frustrating." },
      { title: "4. Always set a hard API spend cap ($5–10)", desc: "An accidental loop can drain an uncapped card — setting a billing limit in OpenAI/Anthropic protects you 100%." },
      { title: "5. Never hide your tourism background", desc: "Real client ops experience + fluent Spanish is far more valuable to Spanish businesses than generic tech theory." }
    ]
  }
};
