// ============================================================
// AI BASICS PORTAL — app.js
// ============================================================

// ---- DATA ----
const WAVES = [
  { num:"01", era:"2010–2020", title:"Predictive AI", icon:"📊",
    what:"AI that predicts based on patterns — but cannot create or explain.",
    examples:["Netflix recommendation engine","Gmail spam filter","Credit score algorithms","Fraud detection systems","Medical image diagnosis"],
    limitation:"Only one task per system. Cannot explain its reasoning. Cannot create.",
    youNow:"Still powers most background AI in apps you use daily." },
  { num:"02", era:"2022–2023", title:"Generative AI", icon:"✍️",
    what:"AI that creates — text, images, code, audio. ChatGPT launches Nov 2022. 100M users in 60 days.",
    examples:["ChatGPT (Nov 2022)","DALL-E image generation","GitHub Copilot code completion","Claude 1.0 launch","Stable Diffusion"],
    limitation:"Generates outputs but doesn't truly reason or plan. Can hallucinate easily.",
    youNow:"The foundation everything is built on. Most consumer AI tools are still Wave 2." },
  { num:"03", era:"2024–2025", title:"Reasoning AI", icon:"🤔",
    what:"AI that thinks before answering. Slow deliberate reasoning mode produces dramatically better results for complex tasks.",
    examples:["OpenAI o1/o3 reasoning","Claude Extended Thinking","DeepSeek R1","Google Gemini reasoning","Better math & logic performance"],
    limitation:"Much slower and more expensive than Wave 2. Not always needed.",
    youNow:"Use for complex analysis, multi-step planning, coding, and strategic decisions." },
  { num:"04", era:"2025–2026 ← WE ARE HERE", title:"Autonomous AI / Agents", icon:"🤖",
    what:"AI that acts, not just responds. Agents plan tasks, use tools, and work autonomously across apps without constant human input.",
    examples:["OpenClaw — personal agent on WhatsApp","Hermes Agent — self-improving persistent AI","Claude Cowork — desktop AI worker","Claude Code — autonomous coding agent","n8n AI agents — workflow automation"],
    limitation:"Still early — hallucination risk is higher in multi-step tasks. Security concerns with system access.",
    youNow:"This entire course focuses here. The biggest career leverage is in understanding and deploying agents." }
];

const FOUNDATION = [
  { name:"Anthropic", model:"Claude Opus/Sonnet/Haiku", strength:"Reasoning, writing, long context" },
  { name:"OpenAI",    model:"GPT-5.5, o3 reasoning",   strength:"Versatility, data analysis, images" },
  { name:"Google",    model:"Gemini 3",                 strength:"Real-time web, multimodal, Google Workspace" },
  { name:"Meta",      model:"Llama 3 (open source)",    strength:"Free to use, run locally, customizable" }
];

const APP_LAYER = [
  { cat:"AI Assistants", tools:["Claude.ai","ChatGPT","Gemini","Copilot","NotebookLM"] },
  { cat:"Research",      tools:["Perplexity AI","NotebookLM","Fathom","Julius AI"] },
  { cat:"Images",        tools:["Midjourney v7","Canva AI","Ideogram","Firefly"] },
  { cat:"Video & Voice", tools:["HeyGen","Sora 2","Veo 3","ElevenLabs"] },
  { cat:"Automation",    tools:["Zapier","Make","n8n"] },
  { cat:"Building",      tools:["Lovable","Bolt.new","Claude Code"] }
];

const BIG3 = [
  { model:"Claude", company:"Anthropic", icon:"✦", accentVar:"--accent-indigo",
    best:"Deep reasoning, long documents, writing", context:"1M tokens",
    free:"Yes (Sonnet 4.6)", standout:"Projects + Skills + Memory system. Most honest about limitations.",
    weakness:"No native image or video generation", pay:"$20/mo Pro",
    why:"Most capable for professional writing, analysis, and reasoning. Used by Deloitte (470K employees), Thomson Reuters (1M+ users)." },
  { model:"ChatGPT", company:"OpenAI", icon:"◆", accentVar:"--accent-emerald",
    best:"Versatility, data analysis, images, voice", context:"128K tokens",
    free:"Yes (GPT-4o mini)", standout:"Sora integration, DALL-E 3 images, voice mode, Advanced Data Analysis from spreadsheets.",
    weakness:"Can lean agreeable — may not push back on flawed ideas", pay:"$20/mo Plus",
    why:"Covered in Week 4–5. Best tool for data-heavy tasks, image generation, and on-the-go voice use." },
  { model:"Gemini 3", company:"Google", icon:"◈", accentVar:"--accent-sky",
    best:"Real-time research, Google Workspace", context:"1M tokens",
    free:"Yes (Gemini 1.5 Flash)", standout:"Deep Research mode: 10-minute multi-source research. NotebookLM. Full Google Workspace integration.",
    weakness:"Lags on long-form creative writing compared to Claude", pay:"$20/mo Advanced",
    why:"Covered in Week 4. Essential if you live in Google Docs/Sheets/Gmail. Best for current event research." }
];

const MATRIX = [
  { task:"Analyze a 50-page contract",       winner:"Claude",              badge:"claude", why:"1M context + extended thinking + structured output", others:"ChatGPT (128K limit hit), Gemini (possible)" },
  { task:"Generate 20 ad copy variations",   winner:"ChatGPT",             badge:"chatgpt",why:"Versatile creative engine + easy iteration",         others:"Claude (also good), Gemini (weaker on pure creative)" },
  { task:"Research a competitor last week",  winner:"Perplexity / Gemini", badge:"gemini", why:"Real-time web access with citations",                 others:"Claude/ChatGPT (training cutoff issue)" },
  { task:"Build a marketing dashboard app",  winner:"Lovable + Claude Code",badge:"claude",why:"No-code app builder + AI coding agent",               others:"Coming in Month 3" },
  { task:"Write a quarterly board report",   winner:"Claude",              badge:"claude", why:"Long-form structure, nuanced reasoning, honest tone", others:"ChatGPT (also capable)" },
  { task:"Automate lead data entry to CRM",  winner:"n8n + OpenClaw",      badge:"chatgpt",why:"Workflow automation + personal agent",                others:"Coming in Month 2" },
  { task:"Summarize 6 hours of recordings", winner:"Fathom / Otter.ai",   badge:"gemini", why:"Purpose-built meeting AI with action items",          others:"Claude (with transcripts)" },
  { task:"Training video in 5 languages",   winner:"HeyGen + ElevenLabs", badge:"chatgpt",why:"AI avatar + multilingual voice cloning",              others:"Coming in Month 1 Week 7" }
];

const MODEL_TIERS = [
  { name:"Claude Haiku 4.5", badge:"FASTEST", badgeColor:"#0ea5e9",
    speed:"⚡⚡⚡", intelligence:"⚡⚡", cost:"Lowest",
    best:"High-volume simple tasks, real-time chatbots, quick reformats, agent subtasks",
    avoid:"Complex reasoning, long document analysis, strategic decisions",
    analogy:"The capable junior analyst — fast and reliable for straightforward tasks" },
  { name:"Claude Sonnet 4.6", badge:"DAILY DRIVER ★", badgeColor:"#f59e0b",
    speed:"⚡⚡", intelligence:"⚡⚡⚡", cost:"Balanced",
    best:"Professional writing, long-form analysis, research, coding, 1M token context — handles 90% of all work",
    avoid:"Only when you need absolute maximum depth (use Opus then)",
    analogy:"The senior manager — excellent judgment, handles almost everything with confidence" },
  { name:"Claude Opus 4.6/4.7", badge:"MOST POWERFUL", badgeColor:"#8b5cf6",
    speed:"⚡", intelligence:"⚡⚡⚡⚡", cost:"Highest",
    best:"Complex legal/financial analysis, strategic planning, code architecture, extended thinking mode",
    avoid:"Simple tasks (overkill), speed-sensitive use cases",
    analogy:"The partner-level expert — you call them in for the genuinely hard cases only" }
];

const KEY_FEATURES = [
  { name:"Claude Projects", icon:"📁",
    what:"Persistent workspaces with custom instructions, uploaded knowledge, and chat history all in one place.",
    how:"Create Project → Add instructions → Upload docs → All chats stay organized here",
    tip:"Set once, use forever. Claude reads your instructions at the start of every conversation." },
  { name:"Claude Skills", icon:"🔧",
    what:"Reusable instruction sets that encode a specific expertise or workflow. A skill is a SKILL.md file that tells Claude exactly how to approach a task.",
    how:"Type /skillname in any Project → Claude activates that expertise automatically",
    tip:"Build a library of skills for your most common tasks. Share them with your team." },
  { name:"Memory System", icon:"🧠",
    what:"As of March 2026, Claude remembers your name, communication preferences, ongoing projects, and style across all conversations — including the free tier.",
    how:"Settings → Capabilities → Memory → View/edit/delete stored memories anytime",
    tip:"Full transparency: you see every stored memory and can edit or wipe them completely." },
  { name:"Artifacts", icon:"📄",
    what:"When Claude creates substantial outputs (documents, code, charts), they appear in a dedicated side panel — not buried in chat.",
    how:"Just ask Claude to create something — artifacts appear automatically for substantial outputs",
    tip:"Artifacts are editable. Ask Claude to revise specific parts without touching the rest." },
  { name:"Web Search", icon:"🔍",
    what:"Real-time internet access. When toggled on, Claude searches the web and cites sources in its responses.",
    how:"Toggle the search icon in the chat interface before sending your prompt",
    tip:"Always toggle ON when asking about: current events, recent news, market data, recent product launches." },
  { name:"File Upload", icon:"📎",
    what:"Upload PDFs, Word docs, spreadsheets, images, and more. Claude reads and analyzes them directly in the conversation.",
    how:"Drag and drop or click the attachment icon. Works with PDFs, DOCX, XLSX, images, and more.",
    tip:"Combine with Projects: upload your company docs to the Knowledge Base once, reference them forever." }
];

const INTERFACES = [
  { name:"Claude.ai", label:"START HERE", labelColor:"#10b981",
    desc:"Web + mobile chat interface",
    features:["Chat, Projects, Skills","Document analysis","Memory system","Web search toggle","Free tier available"],
    when:"95% of your daily AI work happens here." },
  { name:"Claude Code", label:"MONTH 3", labelColor:"#f59e0b",
    desc:"Terminal-based AI coding agent",
    features:["Natural language → working code","Computer use: opens files, runs tools","/loop: scheduled coding tasks","VS Code extension","Remote control from phone"],
    when:"Build real apps without being a developer." },
  { name:"Claude Cowork", label:"MONTH 2", labelColor:"#8b5cf6",
    desc:"Desktop AI worker (Pro/Max only)",
    features:["Controls your computer autonomously","Dispatch: assign tasks from phone","38+ connectors (Gmail, Notion, Slack)","Scheduled background tasks","Computer use GA March 2026"],
    when:"Build a system that works while you sleep." }
];

const PRICING = [
  { feature:"Model access",        free:"Claude Sonnet 4.6",      paid:"Sonnet + Opus 4.7" },
  { feature:"Message limits",      free:"~20 msgs/day (approx)",  paid:"Up to 5x more messages" },
  { feature:"Context window",      free:"Full 1M tokens",         paid:"Full 1M tokens" },
  { feature:"Projects",            free:"Yes",                    paid:"Yes" },
  { feature:"Memory",              free:"Yes (March 2026+)",      paid:"Yes" },
  { feature:"File uploads",        free:"Yes",                    paid:"Yes" },
  { feature:"Extended thinking",   free:"No",                     paid:"Yes (Opus 4.7)" },
  { feature:"Claude Code",         free:"Limited",                paid:"Higher limits" },
  { feature:"API access",          free:"No",                     paid:"Separate API pricing" },
  { feature:"Priority access",     free:"No",                     paid:"Yes" }
];

const DOMAINS = [
  { id:"marketing", label:"📢 Marketing" },
  { id:"sales",     label:"🤝 Sales" },
  { id:"hr",        label:"👥 HR & People" },
  { id:"finance",   label:"📊 Finance" },
  { id:"ops",       label:"⚙️ Operations" },
  { id:"support",   label:"🎧 Customer Support" },
  { id:"education", label:"🎓 Education" },
  { id:"legal",     label:"⚖️ Legal" }
];

const PLAYBOOK = {
  marketing: {
    headline:"Go from brief to campaign in minutes, not days.",
    pain:"Content demands are endless. Briefs arrive Friday at 5pm. You need 10 variations for A/B tests. Your agency costs ₹50,000 per content piece.",
    trigger:"When you have a new campaign brief, need content repurposing, or want A/B testing copy.",
    prompts:[
      { title:"Brand Voice Brief",
        desc:"Create a full campaign brief including hook angle, content pillars, headline variations, and CTAs.",
        prompt:`You are a senior marketing strategist. I'm launching a [PRODUCT] for [TARGET AUDIENCE] in [MARKET]. Our brand tone is [TONE]. Create a campaign brief including: hook angle, 3 content pillars, 5 headline variations, and 2 CTAs. Format as a document I can share with my team.`,
        tip:"Replace all [BRACKETS] with specifics. The more detail you give, the better the output." },
      { title:"Social Media Variations",
        desc:"Generate 15 social post variations across LinkedIn, Instagram, and Twitter from one brief.",
        prompt:`Based on this campaign brief: [PASTE BRIEF]. Generate 15 variations of the main post — 5 for LinkedIn (professional, insight-led), 5 for Instagram (visual, emotional), 5 for Twitter/X (punchy, provocative). Each under the character limit for each platform.`,
        tip:"Run this after the Brand Voice Brief prompt for a complete campaign in one session." },
      { title:"A/B Email Subject Lines",
        desc:"Generate 10 subject line variations testing different psychological triggers.",
        prompt:`Write 10 subject line variations for an email promoting [OFFER]. Test these hypotheses: 1) curiosity gap, 2) specific benefit, 3) social proof, 4) urgency, 5) question. Rate each 1–10 for predicted open rate and explain why. I'm targeting [AUDIENCE] in [INDUSTRY].`,
        tip:"Use ChatGPT for this one — it tends to be more creative with short-form copy variations." },
      { title:"Blog → 10 Content Formats",
        desc:"Repurpose one blog post into 10 different content formats across all channels.",
        prompt:`Take this blog post and repurpose it into: 1 LinkedIn article hook, 3 tweet threads, 1 email newsletter intro, 1 YouTube script outline, 3 Instagram caption options, 2 WhatsApp broadcast messages, 1 podcast talking points list. Blog post: [PASTE POST]`,
        tip:"This single prompt can replace a full day of a content team's work." }
    ]
  },
  sales: {
    headline:"Research every prospect in 3 minutes. Personalize every message.",
    pain:"You have 50 leads to research, 100 follow-ups to write, and a quota. Personalization takes hours. Generic outreach gets 2% response rates.",
    trigger:"When you need prospect research, cold outreach, follow-up sequences, or meeting prep.",
    prompts:[
      { title:"Company Deep Research",
        desc:"Get a complete sales intelligence brief on any target company in minutes.",
        prompt:`Research this company and give me a sales intelligence brief: Company: [NAME]. Include: their core business model, recent news (last 90 days), likely pain points for a [YOUR PRODUCT CATEGORY] vendor, key decision-maker roles I should target, 3 conversation hooks that would resonate with their leadership team. Be specific, not generic.`,
        tip:"Use Perplexity for the research, then paste results into Claude for the sales angle." },
      { title:"Personalized Cold Email",
        desc:"Write a hyper-personalized sub-80-word cold email with 3 subject line options.",
        prompt:`Write a cold email to [NAME], [TITLE] at [COMPANY]. Context: They recently [RECENT NEWS/EVENT]. Our product [PRODUCT] helps [IDEAL CUSTOMER PROFILE] achieve [OUTCOME] in [TIMEFRAME]. Constraints: Under 80 words. One clear CTA (15-min call). Sound like a human, not a template. Subject line: test 3 options.`,
        tip:"The 'They recently' field is the key. Specificity in that one line doubles response rates." },
      { title:"4-Touch Follow-up Sequence",
        desc:"Build a complete follow-up sequence for non-responders across 21 days.",
        prompt:`Write a 4-touch follow-up sequence for a prospect who opened my email but didn't respond. Touch 1 (Day 3): Add value — send [RELEVANT RESOURCE]. Touch 2 (Day 7): Social proof. Touch 3 (Day 14): Reframe the offer. Touch 4 (Day 21): Breakup email. Each under 50 words. Different angle each time.`,
        tip:"The breakup email (Touch 4) consistently generates the highest response rate in the sequence." },
      { title:"Discovery Call Prep Brief",
        desc:"Get 5 discovery questions, 3 objection responses, and expert positioning — in 3 minutes.",
        prompt:`I have a discovery call in 2 hours with [ROLE] at [COMPANY]. Their industry: [INDUSTRY]. My product solves [PROBLEM]. Give me: 5 discovery questions that reveal budget and urgency, 3 objections they'll likely raise + my responses, 2 case studies from similar companies I should mention, and 1 question that will make me sound like an expert in their world.`,
        tip:"Run this 2 hours before any important call. It takes 3 minutes and makes you sound like you've done 3 hours of prep." }
    ]
  },
  hr: {
    headline:"From 200 CVs to a shortlist in 20 minutes.",
    pain:"You get 200 applications for one role. Writing JDs takes 3 hours. Interview questions are recycled. Performance reviews are subjective.",
    trigger:"When hiring, onboarding, running reviews, or building team policies.",
    prompts:[
      { title:"Job Description Builder",
        desc:"Write a compelling, non-corporate JD that attracts top candidates.",
        prompt:`Write a job description for [ROLE TITLE] at a [COMPANY TYPE] in [INDUSTRY]. Seniority: [LEVEL]. Team: [TEAM CONTEXT]. We're looking for someone who [KEY OUTCOME IN 90 DAYS]. Write: attractive opening (not corporate-speak), must-have vs nice-to-have requirements, what makes this role unique, and compensation transparency section. Tone: [TONE]. Keep under 600 words.`,
        tip:"Include a specific 90-day outcome. It signals you know what success looks like and filters serious candidates." },
      { title:"CV Screening Rubric",
        desc:"Build a 5-point scoring rubric with green/yellow/red flags for any role.",
        prompt:`I'm hiring a [ROLE]. The top 3 things that matter are: [CRITERIA 1, 2, 3]. Create a scoring rubric I can use to evaluate CVs: a 5-point scale for each criterion with specific indicators at each level. Include green flags (auto-advance), yellow flags (probe in interview), and red flags (automatic screen-out).`,
        tip:"Share this rubric with every interviewer before they start screening. Consistency across reviewers improves hire quality significantly." },
      { title:"Structured Interview Guide",
        desc:"Create behavioral + situational + technical interview questions with model answers.",
        prompt:`Create a structured interview guide for [ROLE]. Include: 5 behavioral questions (STAR format) targeting [COMPETENCY 1] and [COMPETENCY 2], 3 situational questions testing [SCENARIO], 2 technical/skills assessment questions, and 1 culture fit question. For each question, include: what a strong answer looks like, and what a weak answer looks like.`,
        tip:"Structured interviews with consistent questions improve predictive validity of hiring by 26% vs unstructured." },
      { title:"Performance Review Draft",
        desc:"Turn rough notes into a balanced, specific, forward-looking review in 2 minutes.",
        prompt:`Write a performance review for an employee with these notes: Strengths: [LIST]. Areas to improve: [LIST]. This year's goals: [LIST]. Goals achieved: [LIST]. Tone: constructive, specific, forward-looking. Format: 3 paragraphs. Achievements, development areas, and goals for next year. Avoid vague praise. Include at least 2 specific examples from my notes.`,
        tip:"The prompt says 'specific examples' explicitly. Claude will flag when your notes are too vague to work with." }
    ]
  },
  finance: {
    headline:"Board decks in 30 minutes. Models explained in plain English.",
    pain:"Financial models take days. Board presentations need hours of formatting. Explaining numbers to non-finance stakeholders is exhausting.",
    trigger:"When building board packs, variance reports, or explaining financial data to non-finance audiences.",
    prompts:[
      { title:"Data Narrative from Numbers",
        desc:"Turn raw financial data into a board-ready narrative with highlights and risks.",
        prompt:`Here is our Q3 financial data: [PASTE DATA OR TABLE]. Write the financial narrative for our board pack. Structure: 3 key highlights, revenue vs plan analysis, cost variance explanation, and 2 forward-looking risks with mitigation. Tone: direct and factual. Audience: board members who are not finance specialists. Avoid jargon.`,
        tip:"Use Julius AI to analyze the spreadsheet data first, then paste the summary into Claude for the narrative." },
      { title:"Variance Analysis",
        desc:"Get executive-ready explanations for every significant budget variance.",
        prompt:`I have these budget vs actual numbers: [PASTE TABLE]. For each significant variance (>10%), write a one-sentence explanation of the likely cause and a recommended action. Then write an executive summary (3 sentences) that a CEO could read in 30 seconds. Highlight the 2 most urgent items.`,
        tip:"Paste your table directly as text. Claude can parse structured data from plain text remarkably well." },
      { title:"Financial Model Explainer",
        desc:"Translate a complex financial model into plain English for non-finance stakeholders.",
        prompt:`Explain this financial model to a non-finance audience: [PASTE MODEL DESCRIPTION OR SCREENSHOT]. Translate each assumption into plain English. Highlight the 3 assumptions that most affect the output. Flag anything that looks optimistic or that needs stress-testing. Write as if explaining to a smart non-finance colleague.`,
        tip:"This prompt is worth gold when preparing for investor presentations or stakeholder meetings." }
    ]
  },
  ops: {
    headline:"Map every process. Find every automation. Save every hour.",
    pain:"Processes live in people's heads. Automations are on someone else's to-do list. Every month the same manual report gets built from scratch.",
    trigger:"When documenting processes, identifying automation opportunities, or building operational systems.",
    prompts:[
      { title:"Process Documentation (SOP)",
        desc:"Convert any verbal process description into a step-by-step SOP document.",
        prompt:`I'm going to describe a business process. Convert it into a structured SOP document with: step-by-step numbered instructions, owner for each step, estimated time per step, tools required, decision points (if X then Y), and common failure modes. Here's the process: [DESCRIBE VERBALLY OR IN NOTES]. Format it so a new employee could follow it from Day 1.`,
        tip:"Just speak naturally about the process. Claude handles the structuring — you don't need to write it formally first." },
      { title:"Automation Opportunity Audit",
        desc:"Assess your team's recurring tasks and rank them by automation ROI.",
        prompt:`Here is a list of my team's recurring weekly tasks: [LIST TASKS WITH APPROXIMATE TIME EACH]. For each task: assess automation potential (High/Medium/Low), suggest the best tool to automate it, estimate weekly hours saved, and flag any tasks that sound manual but actually require human judgment. Sort by highest ROI automation first.`,
        tip:"This output becomes your automation roadmap for the next quarter. Prioritize anything marked High with >2 hrs/week." },
      { title:"Vendor Communication Template",
        desc:"Build professional vendor communication templates for 3 different relationship tones.",
        prompt:`Write a vendor communication template for: [SCENARIO — e.g., requesting a quote, escalating a delivery issue, renegotiating terms]. We are a [COMPANY TYPE]. Tone: [PROFESSIONAL/FIRM/COLLABORATIVE]. Include: clear subject line, context paragraph, specific ask, deadline, and professional close. Create 3 variations for different relationship warmth levels.`,
        tip:"Save your favorite variation as a Claude Skill. One word triggers the full template next time." }
    ]
  },
  support: {
    headline:"Resolve 80% of tickets before a human reads them.",
    pain:"Same 10 questions asked 500 times a day. Agents copy-paste the same responses. Response time SLAs get missed. Customer satisfaction suffers.",
    trigger:"When handling tickets, building FAQs, classifying support volume, or training agents.",
    prompts:[
      { title:"Ticket Response Draft",
        desc:"Get a specific, empathetic, under-120-word response for any support ticket.",
        prompt:`You are a senior customer support specialist for [COMPANY TYPE]. Here is the customer's message: "[PASTE TICKET]". Draft a response that: directly addresses their specific issue (not generic), includes a resolution or clear next step, is empathetic without being over-apologetic, and is under 120 words. If you need information I haven't provided, list what's missing.`,
        tip:"The 'list what's missing' instruction prevents Claude from making up details it doesn't have." },
      { title:"Sentiment & Urgency Classifier",
        desc:"Classify 10 tickets at once by sentiment, urgency, category, and recommended action.",
        prompt:`Classify these 10 support tickets by: Sentiment (Positive/Neutral/Frustrated/Angry), Urgency (High/Medium/Low), Category (Billing/Technical/Shipping/Product/Complaint/Other), and Recommended action (Respond now/Standard SLA/Escalate/Self-service). Here are the tickets: [PASTE TICKETS]`,
        tip:"Paste tickets numbered 1–10. Claude outputs a clean table you can paste directly into your support system." },
      { title:"FAQ Builder from Tickets",
        desc:"Analyze 50 recent tickets and build a high-impact FAQ document automatically.",
        prompt:`Here are 50 of our most common support tickets from the last 30 days: [PASTE OR DESCRIBE]. Identify the top 10 repeated questions. For each: write a clear FAQ answer under 100 words, suggest the URL or doc section to link to, and rate how well this reduces ticket volume (High/Medium/Low impact). Output as a formatted FAQ document.`,
        tip:"Run this quarterly. Each FAQ you publish deflects dozens of future tickets." }
    ]
  },
  education: {
    headline:"Personalize learning for every student. At scale.",
    pain:"One lesson plan for 40 different learning levels. Grading takes evenings. Assessment questions run out. Every student needs different explanations.",
    trigger:"When designing lessons, creating assessments, explaining complex concepts, or differentiating instruction.",
    prompts:[
      { title:"Adaptive Lesson Plan",
        desc:"Create a complete lesson plan with hook, segments, activity, and differentiation strategies.",
        prompt:`Create a lesson plan for teaching [TOPIC] to [AGE GROUP/GRADE]. Duration: [TIME]. Learning outcomes: [OUTCOMES]. Include: an engaging opening hook, 3 teaching segments with time estimates, a hands-on activity, a formative assessment question, and differentiation strategies for advanced and struggling students. Format for a teacher to follow in real time.`,
        tip:"The differentiation strategies section is the most valuable part — it's what takes teachers hours to develop manually." },
      { title:"Multi-Level Concept Explainer",
        desc:"Get the same concept explained at 3 different reading/knowledge levels with analogies.",
        prompt:`Explain [CONCEPT] at 3 reading levels: 1) A 10-year-old with no background, 2) A high school student who knows the basics, 3) A university student in this field. Each explanation should be under 150 words, use a different analogy for each level, and end with one question that checks understanding.`,
        tip:"Use the Level 1 explanation to check if you actually understand the concept yourself." },
      { title:"Assessment Question Generator",
        desc:"Generate 20 assessment questions across multiple-choice, short answer, scenario-based, and discussion formats.",
        prompt:`Generate 20 assessment questions for the topic: [TOPIC]. Include: 5 multiple-choice (with answer key and explanation for each wrong answer), 5 short answer questions (with model answers), 5 scenario-based questions that test application (not recall), and 5 discussion questions with marking rubric. Avoid trick questions. Target: [GRADE LEVEL]`,
        tip:"The scenario-based questions are gold — they test whether students can apply knowledge, not just recall it." }
    ]
  },
  legal: {
    headline:"First-pass contract review in minutes. Client briefs in seconds.",
    pain:"Contract review takes hours of billable time. Explaining legal concepts to non-lawyers takes patience. Research across case law is exhaustive.",
    trigger:"When doing first-pass contract review, drafting client explainers, or flagging legal risks.",
    prompts:[
      { title:"Contract Risk Flags",
        desc:"Identify missing clauses, one-sided terms, ambiguous language, and IP issues in any contract.",
        prompt:`Review this contract and identify: 1) Clauses that are missing and should be included, 2) Clauses that are unusually one-sided against [PARTY], 3) Ambiguous language that could be disputed, 4) IP ownership provisions and their implications, 5) Exit and termination clauses. For each item: state the risk level (High/Medium/Low) and suggest alternative language. Contract: [PASTE EXCERPT]

IMPORTANT: This is a first-pass review tool. All output must be reviewed by a qualified lawyer before use.`,
        tip:"Always include the IMPORTANT disclaimer. Claude is a first-pass tool, not a lawyer replacement." },
      { title:"Legal Concept in Plain English",
        desc:"Explain any legal clause to a non-lawyer with analogies, protections, and risks.",
        prompt:`Explain [LEGAL CONCEPT / CLAUSE TYPE] to a business founder who has no legal background. Use: a plain English explanation (under 100 words), a real-world analogy they'd understand, 2 examples of when this clause protects them, 2 examples of when it could be used against them, and 3 questions they should ask their lawyer about it.`,
        tip:"This prompt builds client trust. When you can explain complex clauses simply, you become the trusted advisor — not just the drafter." }
    ]
  }
};

const STEPS = [
  { num:1, title:"Create Your Claude Account", time:"2 min",
    desc:"Go to claude.ai and sign up with your email or Google account. The free tier gives you access to Claude Sonnet 4.6 — the most capable everyday model.",
    action:"Open claude.ai → Sign up → Verify email",
    tip:"Use your work email so you can upgrade to a team/enterprise plan later without switching accounts.",
    check:"You can send your first message and see a response." },
  { num:2, title:"Set Up Memory", time:"2 min",
    desc:"Tell Claude who you are before you set up Projects. This becomes the persistent background context across every new conversation.",
    action:"In any new chat, type this memory prompt → Claude will remember it",
    tip:"Then check Settings → Capabilities → Memory to see what was stored. Edit anything that's off.",
    check:"In a new chat, Claude greets you by context without you explaining yourself." },
  { num:3, title:"Create Your First Project", time:"5 min",
    desc:"Projects are persistent workspaces. Create one for your most important recurring work. Everything you teach Claude in this Project stays here.",
    action:"Sidebar → Projects → New Project → Name it → Add Instructions",
    tip:"Upload one document to the Knowledge Base — your company overview, a product doc, or your role description.",
    check:"Inside the Project, ask: \"Suggest 5 ways I could be using AI to save time in my role.\" See how it responds." },
  { num:4, title:"Run Your First Real Prompt", time:"3 min",
    desc:"Don't test Claude with a toy prompt. Use a real task from your actual work right now. That's the fastest way to see the value.",
    action:"Upload a PDF → Ask: 'Summarize in 5 bullets. What's the one thing I must act on?'",
    tip:"The more specific and real your prompt, the more useful the output. Vague in = vague out.",
    check:"You saved at least 10 minutes on a real task." },
  { num:5, title:"Build Your Prompt Library", time:"Ongoing",
    desc:"The single most valuable habit: save every great prompt you write. After 2 weeks, you'll have a personal playbook that saves hours every month.",
    action:"Create a Notion page or Google Doc called \"My Prompt Library\"",
    tip:"The best prompt library is organized by trigger — \"when I need to do X, use this prompt.\" Not by category alone.",
    check:"After 2 weeks, you have 10+ prompts saved that you actually use regularly." }
];

// ============================================================
// PAGE NAV
// ============================================================
const PAGE_META = {
  how:       { icon:"🧠", label:"How AI Works",     accent:"MODULE 1" },
  landscape: { icon:"🗺️", label:"AI Landscape 2026", accent:"MODULE 2" },
  claude:    { icon:"✦",  label:"Claude Deep Dive",  accent:"MODULE 3" },
  industry:  { icon:"💼", label:"Industry Playbook", accent:"MODULE 4" },
  start:     { icon:"🚀", label:"Quick Start Guide", accent:"MODULE 5" }
};

function switchPanel(id) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const panel = document.getElementById('panel-' + id);
  if (panel) { panel.classList.add('active'); panel.style.opacity = 0; requestAnimationFrame(() => { panel.style.transition = 'opacity 0.3s ease'; panel.style.opacity = 1; }); }
  const nav = document.getElementById('nav-' + id);
  if (nav) nav.classList.add('active');
  const meta = PAGE_META[id];
  if (meta) {
    document.getElementById('page-accent').textContent = meta.accent;
  }
  if (id === 'landscape') animateBars();
  if (id === 'industry' && !document.querySelector('.playbook-domain-btn')) buildPlaybookSidebar();
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
});

// Sub-tabs
document.querySelectorAll('.subtab').forEach(tab => {
  tab.addEventListener('click', () => {
    const parent = tab.dataset.parent;
    document.querySelectorAll(`[data-parent="${parent}"]`).forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const subpanelId = 'subpanel-' + tab.dataset.subpanel;
    // Hide all subpanels in same parent panel
    const parentPanel = document.getElementById('panel-' + parent);
    parentPanel.querySelectorAll('.subpanel').forEach(sp => sp.classList.remove('active'));
    const sp = document.getElementById(subpanelId);
    if (sp) { sp.classList.add('active'); }
    if (tab.dataset.subpanel === 'context') setTimeout(animateBars, 100);
    if (tab.dataset.subpanel === 'matrix') buildMatrix();
  });
});

// ============================================================
// TOKENIZER
// ============================================================
const TOKEN_COLORS = ['tok-blue','tok-emerald','tok-amber','tok-rose','tok-purple'];
function estimateTokens(text) {
  if (!text.trim()) return 0;
  const words = text.trim().split(/\s+/);
  let total = 0;
  words.forEach(w => {
    if (w.length <= 3) total += 1;
    else if (w.length <= 6) total += 1;
    else if (w.length <= 10) total += 2;
    else total += Math.ceil(w.length / 4);
    // extra for punctuation/apostrophes
    const extras = (w.match(/['\-]/g)||[]).length;
    total += extras;
  });
  return total;
}

function renderTokens(text) {
  const visual = document.getElementById('tokenizer-visual');
  const words = text.trim() ? text.trim().split(/\s+/) : [];
  visual.innerHTML = '';
  let ci = 0;
  words.forEach(w => {
    let toks = w.length <= 3 ? 1 : w.length <= 6 ? 1 : w.length <= 10 ? 2 : Math.ceil(w.length/4);
    toks += (w.match(/['\-]/g)||[]).length;
    const el = document.createElement('div');
    el.className = 'token-word ' + TOKEN_COLORS[ci % TOKEN_COLORS.length];
    el.innerHTML = `${w}<span class="token-label">${toks} tok</span>`;
    visual.appendChild(el);
    ci++;
  });
}

function updateTokenizerStats(text) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const tokens = estimateTokens(text);
  const chars = text.length;
  document.getElementById('word-count').textContent = words;
  document.getElementById('token-count').textContent = tokens;
  document.getElementById('char-count').textContent = chars;
  document.getElementById('cost-est').textContent = '$' + (tokens * 0.00001).toFixed(5);
  renderTokens(text);
}

const tokInput = document.getElementById('tokenizer-input');
if (tokInput) {
  tokInput.addEventListener('input', e => updateTokenizerStats(e.target.value));
  updateTokenizerStats(tokInput.value);
}

// ============================================================
// TEMPERATURE SLIDER
// ============================================================
const TEMP_PROFILES = [
  { temp:"0.0", label:"Deterministic", desc:"Identical output every time. No randomness. Essential for compliance, legal, medical, and financial content.", use:"Data analysis, legal summaries, financial reports", avoid:"Creative writing", color:"#0ea5e9" },
  { temp:"0.1", label:"Near-Deterministic", desc:"Extremely consistent with tiny variations. Best for structured data extraction and fact-based Q&A.", use:"Research Q&A, structured extraction", avoid:"Brainstorming", color:"#06b6d4" },
  { temp:"0.2", label:"Precise", desc:"High consistency with minimal variation. Good for technical documentation and factual summaries.", use:"Technical writing, factual summaries", avoid:"Marketing copy", color:"#10b981" },
  { temp:"0.3", label:"Focused", desc:"Sharp and professional. The lowest setting where you still get natural-sounding prose.", use:"Formal reports, executive summaries", avoid:"Poetry, taglines", color:"#84cc16" },
  { temp:"0.4", label:"Professional", desc:"Reliable and natural. Strong for business communication that shouldn't sound robotic.", use:"Business emails, meeting notes", avoid:"Highly creative tasks", color:"#a3e635" },
  { temp:"0.5", label:"Balanced", desc:"The sweet spot for most professional work. Coherent, natural, and slightly varied each time.", use:"Professional writing, reports, emails", avoid:"Pure research tasks", color:"#f59e0b" },
  { temp:"0.6", label:"Engaging", desc:"More variation and personality. Your writing sounds human and lively rather than mechanical.", use:"Blog posts, thought leadership, newsletters", avoid:"Legal/compliance documents", color:"#f97316" },
  { temp:"0.7", label:"Creative+", desc:"Noticeably more creative. Unexpected phrasings and angles appear. Ideal for marketing and content.", use:"Ad copy, social posts, scripts", avoid:"Factual accuracy-critical tasks", color:"#ef4444" },
  { temp:"0.8", label:"Imaginative", desc:"High creativity and unpredictability. Each run gives you meaningfully different ideas.", use:"Brainstorming, ideation, story outlines", avoid:"Reports, citations, facts", color:"#dc2626" },
  { temp:"0.9", label:"Wild", desc:"Very unpredictable. Fascinating and strange outputs. Use when you want truly unconventional ideas.", use:"Creative brainstorming, avant-garde copy", avoid:"Anything requiring coherence", color:"#b91c1c" },
  { temp:"1.0", label:"Maximum Chaos", desc:"Maximum randomness. Every output is unique and often unexpected. Great for creative prompts — risky for factual ones.", use:"Brainstorming, story writing, ad copy ideas", avoid:"Facts, citations, research", color:"#7c3aed" }
];

const slider = document.getElementById('temp-slider');
if (slider) {
  function updateTempDisplay(val) {
    const profile = TEMP_PROFILES[parseInt(val)];
    document.getElementById('temp-value').textContent = profile.temp;
    document.getElementById('temp-title').textContent = profile.label;
    document.getElementById('temp-desc').textContent = profile.desc;
    document.getElementById('temp-use').textContent = profile.use;
    document.getElementById('temp-avoid').textContent = profile.avoid;
    document.getElementById('temp-profile').style.borderLeftColor = profile.color;
    document.getElementById('temp-value').style.color = profile.color;
    const pct = (parseInt(val) / 10) * 100;
    slider.style.background = `linear-gradient(to right, #ffffff ${pct}%, #242424 ${pct}%)`;
  }
  slider.addEventListener('input', e => updateTempDisplay(e.target.value));
  updateTempDisplay(5);
}

// ============================================================
// CONTEXT WINDOW BARS
// ============================================================
function animateBars() {
  document.querySelectorAll('.memory-bar-inner').forEach(bar => {
    const target = bar.dataset.width;
    setTimeout(() => { bar.style.width = target; }, 100);
  });
}

// ============================================================
// BUILD 4 WAVES TIMELINE
// ============================================================
(function buildWaves() {
  const tl = document.getElementById('waves-timeline');
  if (!tl) return;
  const waveAccents = ['var(--white)', 'var(--text-2)', 'var(--white)', 'var(--green)'];
  WAVES.forEach((w, i) => {
    const isLast = i === WAVES.length - 1;
    tl.innerHTML += `
      <div class="timeline-item">
        <div class="timeline-marker">
          <div class="timeline-dot" style="border-color:${waveAccents[i]}">${w.icon}</div>
          ${!isLast ? '<div class="timeline-line"></div>' : ''}
        </div>
        <div class="timeline-content" style="border-left:3px solid ${waveAccents[i]};margin-bottom:${isLast?'0':'8px'}">
          <div class="timeline-meta">
            <span class="timeline-era" style="color:${waveAccents[i]};border-color:${waveAccents[i]}">${w.era}</span>
            <span style="font-size:0.75rem;color:var(--text-dark)">Wave ${w.num}</span>
          </div>
          <div class="timeline-title">${w.title}</div>
          <div class="timeline-body" style="margin-top:8px">${w.what}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px">
            ${w.examples.map(e => `<span style="font-size:0.72rem;background:var(--bg-primary);border:1px solid var(--border-color);padding:3px 8px;border-radius:4px;color:var(--text-muted)">${e}</span>`).join('')}
          </div>
          <div style="margin-top:14px;padding:10px 14px;background:rgba(255,255,255,0.02);border:1px dashed var(--border-color);border-radius:6px;font-size:0.78rem;color:var(--text-muted)">
            ⚠️ <strong style="color:var(--text-main)">Limitation:</strong> ${w.limitation}
          </div>
          <div class="timeline-outcome">
            ✅ <strong style="color:var(--text-main)">Where you are now:</strong>&nbsp;${w.youNow}
          </div>
        </div>
      </div>`;
  });
})();

// ============================================================
// BUILD ECOSYSTEM MAP
// ============================================================
(function buildEcosystem() {
  // Foundation
  const fg = document.getElementById('foundation-grid');
  if (fg) {
    const colors = ['var(--white)','var(--text-2)','var(--white)','var(--text-2)'];
    FOUNDATION.forEach((f,i) => {
      fg.innerHTML += `
        <div style="background:var(--bg-primary);border:1px solid var(--border-color);border-top:3px solid ${colors[i]};border-radius:8px;padding:16px">
          <div style="font-weight:700;color:var(--text-main);margin-bottom:4px">${f.name}</div>
          <div style="font-size:0.75rem;font-family:var(--font-mono);color:${colors[i]};margin-bottom:8px">${f.model}</div>
          <div style="font-size:0.78rem;color:var(--text-muted)">${f.strength}</div>
        </div>`;
    });
  }
  // Application
  const alg = document.getElementById('app-layer-grid');
  if (alg) {
    APP_LAYER.forEach(col => {
      alg.innerHTML += `
        <div style="background:var(--bg-primary);border:1px solid var(--border-color);border-radius:8px;padding:14px">
          <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;color:var(--accent-sky);margin-bottom:10px;letter-spacing:0.5px">${col.cat}</div>
          ${col.tools.map(t => `<div style="font-size:0.78rem;color:var(--text-muted);padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.04)">${t}</div>`).join('')}
        </div>`;
    });
  }
})();

// ============================================================
// BUILD BIG 3
// ============================================================
(function buildBig3() {
  const g = document.getElementById('big3-grid');
  if (!g) return;
  BIG3.forEach((m,_idx) => {
    const color = 'var(--white)';
    g.innerHTML += `
      <div class="card" style="border-top:3px solid ${color}">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
          <div style="width:44px;height:44px;background:var(--bg-tertiary);border:1px solid ${color};border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;color:${color}">${m.icon}</div>
          <div>
            <div style="font-family:var(--font-header);font-weight:700;font-size:1.1rem;color:var(--text-main)">${m.model}</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">by ${m.company}</div>
          </div>
        </div>
        ${[
          ['Best For', m.best, color],
          ['Context', m.context, color],
          ['Free Tier', m.free, '#10b981'],
          ['Standout', m.standout, color],
          ['Limitation', m.weakness, '#f43f5e'],
          ['Paid Plan', m.pay, '#f59e0b']
        ].map(([k,v,c]) => `
          <div style="display:flex;gap:8px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--border-color)">
            <div style="font-size:0.68rem;font-weight:700;text-transform:uppercase;color:${c};min-width:68px;padding-top:2px">${k}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);line-height:1.4">${v}</div>
          </div>`).join('')}
        <div style="margin-top:8px;background:var(--bg-primary);border:1px solid var(--border-color);border-radius:6px;padding:12px">
          <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;color:${color};margin-bottom:4px">Why This Course</div>
          <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.5">${m.why}</p>
        </div>
      </div>`;
  });
})();

// ============================================================
// BUILD DECISION MATRIX
// ============================================================
function buildMatrix() {
  const tbody = document.getElementById('matrix-tbody');
  if (!tbody || tbody.dataset.built) return;
  tbody.dataset.built = '1';
  MATRIX.forEach(row => {
    const badgeClass = row.badge === 'claude' ? 'badge-claude' : row.badge === 'chatgpt' ? 'badge-chatgpt' : 'badge-gemini';
    tbody.innerHTML += `
      <tr>
        <td style="font-weight:500;color:var(--text-main)">${row.task}</td>
        <td><span class="badge-winner ${badgeClass}">${row.winner}</span></td>
        <td>${row.why}</td>
        <td style="font-size:0.8rem">${row.others}</td>
      </tr>`;
  });
}

document.getElementById('matrix-search')?.addEventListener('input', function() {
  const q = this.value.toLowerCase();
  document.querySelectorAll('#matrix-tbody tr').forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

// ============================================================
// BUILD MODEL TIERS
// ============================================================
(function buildModelTiers() {
  const list = document.getElementById('model-tiers-list');
  if (!list) return;
  const borders = ['var(--border-3)','var(--border-3)','var(--border-3)'];
  const badges = ['var(--bg-4)','var(--bg-4)','var(--bg-4)'];
  const badgeTextColors = ['var(--text-1)','var(--text-1)','var(--text-1)'];
  MODEL_TIERS.forEach((m,i) => {
    list.innerHTML += `
      <div class="card" style="border-left:2px solid var(--border-2)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div>
            <div style="font-family:var(--font-hd);font-weight:700;font-size:1.1rem;color:var(--text-1)">${m.name}</div>
            <div style="font-size:0.75rem;color:var(--text-3);margin-top:4px">Speed: <strong style="color:var(--text-2)">${m.speed}</strong> &nbsp;|&nbsp; Intelligence: <strong style="color:var(--text-2)">${m.intelligence}</strong> &nbsp;|&nbsp; Cost: <strong style="color:var(--text-2)">${m.cost}</strong></div>
          </div>
          <span style="background:var(--white);color:var(--bg-0);font-size:0.7rem;font-weight:700;padding:4px 12px;border-radius:6px;white-space:nowrap">${m.badge}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
          <div style="background:var(--bg-1);border:1px solid var(--border-1);border-radius:6px;padding:12px">
            <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;color:var(--text-2);margin-bottom:6px">Best For</div>
            <div style="font-size:0.8rem;color:var(--text-3);line-height:1.5">${m.best}</div>
          </div>
          <div style="background:var(--bg-1);border:1px solid var(--border-1);border-radius:6px;padding:12px">
            <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;color:var(--red);margin-bottom:6px">Avoid For</div>
            <div style="font-size:0.8rem;color:var(--text-3);line-height:1.5">${m.avoid}</div>
          </div>
          <div style="background:var(--bg-1);border:1px solid var(--border-1);border-radius:6px;padding:12px">
            <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;color:var(--text-3);margin-bottom:6px">Analogy</div>
            <div style="font-size:0.8rem;color:var(--text-3);line-height:1.5;font-style:italic">${m.analogy}</div>
          </div>
        </div>
      </div>`;
  });
})();

// ============================================================
// BUILD KEY FEATURES
// ============================================================
(function buildFeatures() {
  const g = document.getElementById('features-grid');
  if (!g) return;
  const accents = ['var(--white)','var(--white)','var(--white)','var(--white)','var(--white)','var(--white)'];
  KEY_FEATURES.forEach((f,i) => {
    g.innerHTML += `
      <div class="card" style="border-top:2px solid var(--border-3)">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
          <div style="font-size:1.5rem">${f.icon}</div>
          <div style="font-family:var(--font-hd);font-weight:700;font-size:1rem;color:var(--text-1)">${f.name}</div>
        </div>
        <p class="card-p" style="margin-bottom:12px">${f.what}</p>
        <div style="background:var(--bg-1);border:1px solid var(--border-1);border-radius:6px;padding:10px 14px;margin-bottom:12px">
          <div style="font-size:0.65rem;font-weight:700;text-transform:uppercase;color:var(--text-2);margin-bottom:4px">How To Use</div>
          <div style="font-size:0.8rem;color:var(--text-3);font-family:var(--font-mono)">${f.how}</div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:8px">
          <span>💡</span>
          <span style="font-size:0.78rem;color:var(--text-3);font-style:italic;line-height:1.5">${f.tip}</span>
        </div>
      </div>`;
  });
})();

// ============================================================
// BUILD INTERFACES
// ============================================================
(function buildInterfaces() {
  const g = document.getElementById('interfaces-grid');
  if (!g) return;
  const colors = ['#10b981','#f59e0b','#8b5cf6'];
  INTERFACES.forEach((itf,i) => {
    g.innerHTML += `
      <div class="card" style="border-top:2px solid var(--border-3)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div style="font-family:var(--font-hd);font-weight:700;font-size:1.05rem;color:var(--text-1)">${itf.name}</div>
          <span style="background:var(--white);color:var(--bg-0);font-size:0.65rem;font-weight:700;padding:3px 10px;border-radius:999px">${itf.label}</span>
        </div>
        <div style="font-size:0.8rem;color:var(--text-2);margin-bottom:14px">${itf.desc}</div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px">
          ${itf.features.map(f => `<div style="display:flex;align-items:center;gap:8px;font-size:0.8rem;color:var(--text-2)"><span style="color:var(--white)">✓</span>${f}</div>`).join('')}
        </div>
        <div style="background:var(--bg-1);border:1px solid var(--border-1);border-radius:6px;padding:10px 14px;font-size:0.78rem;color:var(--text-3);border-left:2px solid var(--border-3)">
          ${itf.when}
        </div>
      </div>`;
  });
})();

// ============================================================
// BUILD PRICING TABLE
// ============================================================
(function buildPricing() {
  const tbody = document.getElementById('pricing-tbody');
  if (!tbody) return;
  PRICING.forEach(row => {
    const freeOk = row.free.toLowerCase() !== 'no';
    const paidIcon = '✅';
    const freeIcon = freeOk ? '✅' : '❌';
    tbody.innerHTML += `
      <tr>
        <td style="font-weight:500;color:var(--text-main)">${row.feature}</td>
        <td>${freeIcon} <span style="color:${freeOk?'var(--text-muted)':'var(--accent-rose)'}">${row.free}</span></td>
        <td>${paidIcon} <span style="color:var(--text-muted)">${row.paid}</span></td>
      </tr>`;
  });
})();

// ============================================================
// BUILD PLAYBOOK SIDEBAR
// ============================================================
function buildPlaybookSidebar() {
  const sb = document.getElementById('playbook-sidebar');
  if (!sb) return;
  DOMAINS.forEach((d,i) => {
    const btn = document.createElement('button');
    btn.className = 'playbook-domain-btn' + (i===0?' active':'');
    btn.dataset.id = d.id;
    btn.textContent = d.label;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.playbook-domain-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPlaybookPane(d.id);
    });
    sb.appendChild(btn);
  });
  renderPlaybookPane(DOMAINS[0].id);
}

function renderPlaybookPane(id) {
  const data = PLAYBOOK[id];
  const domain = DOMAINS.find(d => d.id === id);
  const pane = document.getElementById('playbook-pane');
  if (!data || !pane) return;
  pane.innerHTML = `
    <div class="playbook-header-row">
      <div class="playbook-title">${domain.label}</div>
      <div style="font-size:0.95rem;color:var(--text-muted);font-style:italic;margin-bottom:16px">${data.headline}</div>
      <div class="playbook-pain-box">
        <div class="box-title rose">⚠️ The Pain Point</div>
        <div class="box-desc">${data.pain}</div>
      </div>
      <div class="playbook-trigger-box">
        <div class="box-title emerald">⚡ When To Use AI</div>
        <div class="box-desc">${data.trigger}</div>
      </div>
    </div>
    <div class="prompts-list">
      ${data.prompts.map((p,i) => `
        <div class="prompt-card">
          <div class="prompt-header">
            <div class="prompt-title">Prompt ${i+1}: ${p.title}</div>
          </div>
          <div class="prompt-desc">${p.desc}</div>
          <div class="prompt-box-wrapper">
            <pre class="prompt-code">${escHtml(p.prompt)}</pre>
            <button class="copy-btn" onclick="copyPrompt(this, ${JSON.stringify(p.prompt).replace(/</g,'&lt;')})">
              📋 Copy Prompt
            </button>
          </div>
          ${p.tip ? `<div class="prompt-tip">💡 <em>${p.tip}</em></div>` : ''}
        </div>`).join('')}
    </div>`;
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ============================================================
// COPY TO CLIPBOARD
// ============================================================
function copyPrompt(btn, text) {
  // text may come in as escaped HTML attribute — clean it
  const clean = text.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  navigator.clipboard.writeText(clean).then(() => {
    btn.textContent = '✅ Copied!';
    showToast('Prompt copied to clipboard!');
    setTimeout(() => { btn.innerHTML = '📋 Copy Prompt'; }, 2000);
  }).catch(() => {
    // Fallback for non-https
    const ta = document.createElement('textarea');
    ta.value = clean;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✅ Copied!';
    showToast('Prompt copied to clipboard!');
    setTimeout(() => { btn.innerHTML = '📋 Copy Prompt'; }, 2000);
  });
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">✅</span>${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('fade-out'); setTimeout(() => toast.remove(), 300); }, 2500);
}

// ============================================================
// BUILD QUICK START CHECKLIST
// ============================================================
(function buildChecklist() {
  const list = document.getElementById('step-checklist');
  if (!list) return;
  STEPS.forEach((s,i) => {
    const card = document.createElement('div');
    card.className = 'step-card';
    card.id = 'step-card-' + i;
    card.innerHTML = `
      <div class="step-checkbox-wrapper">
        <input type="checkbox" class="step-checkbox" id="step-cb-${i}" onchange="updateProgress()"/>
      </div>
      <div class="step-detail">
        <div class="step-top">
          <div class="step-num-title">
            <span class="step-number">STEP ${String(s.num).padStart(2,'0')}</span>
            <span class="step-title">${s.title}</span>
          </div>
          <span class="step-time">⏱️ ${s.time}</span>
        </div>
        <div class="step-desc">${s.desc}</div>
        <div class="step-action-badge">→ ${s.action}</div>
        <div class="step-checklist-tip">💡 ${s.tip}</div>
        <div style="margin-top:10px;font-size:0.75rem;color:var(--accent-emerald)">✅ Done when: ${s.check}</div>
      </div>`;
    list.appendChild(card);
  });
})();

function updateProgress() {
  const total = STEPS.length;
  const checked = document.querySelectorAll('.step-checkbox:checked').length;
  const pct = Math.round((checked / total) * 100);
  document.getElementById('progress-pct').textContent = pct + '%';
  document.getElementById('progress-bar').style.width = pct + '%';
  // Mark completed cards
  document.querySelectorAll('.step-checkbox').forEach((cb, i) => {
    const card = document.getElementById('step-card-' + i);
    if (card) card.classList.toggle('completed', cb.checked);
  });
  if (checked === total) showToast('🎉 All steps complete! You\'re ready to use AI like a pro.');
}

// ============================================================
// INIT
// ============================================================
// Initialize matrix on first landscape view
document.getElementById('nav-landscape')?.addEventListener('click', () => {
  setTimeout(buildMatrix, 50);
});
// Initialize playbook on first industry view
document.getElementById('nav-industry')?.addEventListener('click', () => {
  if (!document.querySelector('.playbook-domain-btn')) buildPlaybookSidebar();
});
// Initial tokenizer render
renderTokens(document.getElementById('tokenizer-input')?.value || '');
