import type { Band, Course, Subject } from "@/lib/types";
import { CAPSTONE_NAMES, capstoneTitle } from "./capstones/names";

export const SUBJECTS: Subject[] = [
  { id: "kids", name: "Kids", color: "#f2553a", who: "Ages 5–17, in four age bands" },
  { id: "everyday", name: "Everyday AI", color: "#a3472a", who: "Busy grown-ups and first-timers: parents, grandparents, your phone, your home, your posts" },
  { id: "fluency", name: "AI Fluency", color: "#2457e6", who: "Everyone, no tech needed" },
  { id: "work", name: "AI at Work", color: "#0f9fa8", who: "Office, freelance and small business" },
  { id: "creative", name: "Creative Studio", color: "#e0457b", who: "Artists, creators, anyone making things" },
  { id: "life", name: "AI for Life", color: "#e8890c", who: "Everyday life, every age" },
  { id: "edu", name: "Educators and Parents", color: "#7a4fd6", who: "Teachers, schools and families" },
  { id: "build", name: "Builders", color: "#15183a", who: "Coding with AI: IDEs, agents, MCP" },
  { id: "eng", name: "Agent Engineering", color: "#0b7a5c", who: "Developers shipping agents: loops, graphs, sandboxes, guardrails" },
  { id: "field", name: "AI in Your Field", color: "#c8106f", who: "Finance, Excel, law, medicine, science, marketing and more: how each discipline really uses AI" },
  { id: "games", name: "Game Studio", color: "#e85d04", who: "Make real games with a coding agent, in your browser" },
  { id: "how", name: "How AI Works", color: "#c99a00", who: "Curious people, no math" },
  { id: "society", name: "AI and Society", color: "#5b6478", who: "Ethics, safety and the future" },
];

export const BANDS: { id: Band; name: string; ages: string; color: string; how: string }[] = [
  { id: "sprouts", name: "Sprouts", ages: "Ages 5–7", color: "#f2553a", how: "Tap, talk and look. Everything can be read aloud, and a grown-up plays along." },
  { id: "explorers", name: "Explorers", ages: "Ages 8–10", color: "#2457e6", how: "Short typing, big buttons, a live chat buddy and a picture maker." },
  { id: "makers", name: "Makers", ages: "Ages 11–13", color: "#178f63", how: "Build bots, games, comics and first agents." },
  { id: "teens", name: "Teens", ages: "Ages 13–17", color: "#b5338a", how: "Real tools and real stakes: school, creating, coding, careers." },
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const c = (title: string, subject: string, level: string, units: string, widget: string, band?: Band): Course => ({
  slug: slugify(title),
  title,
  subject,
  level,
  // Every course ends with a capstone: one finished thing the learner made.
  units: [...units.split("|"), ...(CAPSTONE_NAMES[slugify(title)] ? [capstoneTitle(CAPSTONE_NAMES[slugify(title)])] : [])],
  widget,
  band,
});

export const COURSES: Course[] = [
  // Kids: Sprouts
  c("Hello, AI!", "kids", "Sprouts", "AI is a helper tool|Talking to AI with your voice|AI is not alive|Saying please and thank you", "Voice Chat", "sprouts"),
  c("Robot Says", "kids", "Sprouts", "Give a robot steps|Oops! Too unclear|Step by step wins|Make the robot dance", "Robot Says game", "sprouts"),
  c("Draw with Words", "kids", "Sprouts", "Say a thing, see a picture|Add a colour|Add a place|Silly vs serious", "Picture Maker", "sprouts"),
  c("Real or Pretend?", "kids", "Sprouts", "Pictures can be made up|AI can be wrong|Ask a grown-up to check", "Real or AI?", "sprouts"),
  c("Kind and Safe", "kids", "Sprouts", "Keep secrets secret|Tell a grown-up|Screens-off time", "Safe or Not?", "sprouts"),
  // Kids: Explorers
  c("Talking to Chatbots", "kids", "Explorers", "What is a chatbot?|Ask clear questions|Add details: who, what, how long|Ask follow-ups|Pretend you're a… roles|When the bot is wrong|A bot is not a person", "Chat Buddy", "explorers"),
  c("Draw with Words 2", "kids", "Explorers", "Who + where + when|Pick a style|Colours and moods|Fix it with edits|Make a sticker|Who made it? AI art and credit", "Picture Maker", "explorers"),
  c("Story Studio", "kids", "Explorers", "Story starters|Make characters|Choose-your-path stories|Ask for ideas, not the whole story|Illustrate your scenes|Read it aloud", "Story Branches", "explorers"),
  c("Spot the Fake", "kids", "Explorers", "AI can make things up|Check a second source|Real or AI photo game|Fake voices|Tricky ads", "Real or AI?", "explorers"),
  c("How AI Learns", "kids", "Explorers", "Learning from examples|Teach a sorter: cats vs dogs|Bad examples, bad AI|Is it fair?", "Teach-a-Sorter", "explorers"),
  c("Homework Helper, the Right Way", "kids", "Explorers", "Explain it like I'm 10|Quiz me|Check my work, don't do it|Make flashcards|What your teacher allows", "Tutor Mode", "explorers"),
  c("Stay Safe with AI", "kids", "Explorers", "Private info stays private|Bots aren't friends|Feeling weird? Tell someone|Healthy screen time", "Safe or Not?", "explorers"),
  // Kids: Makers
  c("Build a Bot", "kids", "Makers", "Name and personality|Rules: always and never|Give it knowledge|Test it with friends|Fix what breaks", "Block Bot", "makers"),
  c("Make a Game with AI", "kids", "Makers", "Describe your game|Watch the AI build it|Change one thing at a time|Squash bugs by explaining|Publish to the class arcade", "Code Lab (kids)", "makers"),
  c("Game Studio Jr", "kids", "Makers", "Describe it, build it|Make it move|Add a score|Make it yours with sliders|Share it with a grown-up", "Game Studio", "makers"),
  c("My First Agent", "kids", "Makers", "Plans and steps|Tools: calculator, map, paint|Agent maze race|When agents get stuck|Agents need permission", "Agent Maze", "makers"),
  c("Comic Creator", "kids", "Makers", "Plan your panels|Keep a character the same|Speech bubbles|Print your comic", "Picture Maker", "makers"),
  c("AI Music and Voices", "kids", "Makers", "Describe a beat|Write lyrics together|Voice clones need permission", "Beat Describer", "makers"),
  c("AI Detective", "kids", "Makers", "Is this bot fair?|Test it like a scientist|Report what you find", "Teach-a-Sorter", "makers"),
  // Kids: Teens
  c("AI for School, Honestly", "kids", "Teens", "Tutor and quiz modes|Research with citations|Essay feedback without cheating|Exam plans and schedules", "Tutor Mode", "teens"),
  c("Create with AI", "kids", "Teens", "Video, thumbnails and edits|Music and voice|Build a portfolio|Credit and copyright", "Picture Maker", "teens"),
  c("Code an App with an Agent", "kids", "Teens", "Idea to plan|Build with a coding agent|Read what it changed|Ship it to friends", "Code Lab", "teens"),
  c("AI and Your Future", "kids", "Teens", "Jobs that are changing|Skills that matter|Projects for college apps|Using AI on applications honestly", "Chat Buddy", "teens"),
  c("Deepfakes, Scams and You", "kids", "Teens", "Spotting fakes|Blackmail and scam scripts|What to do and who to tell", "Real or AI?", "teens"),
  c("AI and Your Mind", "kids", "Teens", "Companion bots|When to talk to a real person|Healthy habits|Don't outsource your thinking", "Debate Mode", "teens"),
  // Everyday AI
  c("AI on Your Phone", "everyday", "Beginner", "Get set up in five minutes|Talk instead of type|Point your camera and ask|Translate on the spot|What to keep private", "Chat Buddy"),
  c("Make Content That Sounds Like You", "everyday", "Beginner", "Find what you want to post about|A month of post ideas in one sitting|Captions in your own voice|Better photos and simple graphics|Short videos without the fear|Grow without faking it", "Picture Maker"),
  c("Photos, Cards and Family Memories", "everyday", "Beginner", "Fix and clean up old photos|Invitations and greeting cards|A family slideshow with music|Write the story behind the picture|Edited or real: being honest", "Picture Maker"),
  c("Run the House with AI", "everyday", "Beginner", "A week of meals in minutes|Family schedule and chores|Fix it from a photo|Compare before you buy|Forms, letters and fine print", "Chat Buddy"),
  c("Start a Side Business with AI", "everyday", "Beginner", "Shape the idea|Name, look and price list|A simple page people can find|Talking to customers|Posts that bring orders|Money, rules and honesty", "Chat Buddy"),
  c("Messages That Land", "everyday", "Beginner", "Notes to school and work|Hard conversations|Thank-yous, toasts and speeches|Still sounding like you|Writing to family in another language", "Prompt Makeover"),
  c("Fix It, Build It, Keep It Running", "everyday", "Beginner", "Diagnose it from a photo or sound|Plan a weekend project|Car care without the runaround|Read the manual for you|Know when to call a pro", "Chat Buddy"),
  c("Coach, Plan and Play", "everyday", "Beginner", "A weekend everyone wants|Coach a kids' team|Road trips and family travel|Homework help without doing it|Bedtime stories and made-up games", "Chat Buddy"),
  c("Make Time for Your Hobbies", "everyday", "Beginner", "Learn a new skill fast|Plans and cut lists for a build|Gear research without the rabbit hole|Practice plans that stick|Share what you made", "Tutor Mode"),
  c("Stay Close to the Grandkids", "everyday", "Beginner", "Video calls that work|Talk about what they love|Games and stories from far away|Voice notes, photos and little surprises|Keep up with their world", "Chat Buddy"),
  c("Write Your Life Story", "everyday", "Beginner", "Get the memories flowing|Tell it out loud|Shape it into chapters|Old photos and the stories behind them|Share it with the family", "Prompt Makeover"),
  c("Independent Living with AI", "everyday", "Beginner", "Read anything: letters, labels, menus|Medicines and appointments straight|Getting around and travel|Learn something new at any age|Check before you click or pay", "Safe or Not?"),
  // Fluency
  c("AI 101", "fluency", "Beginner", "What AI actually is|Chatbots vs assistants vs agents|What AI is great and bad at|Tour of the big tools|Free vs paid plans|Your first 10 minutes", "Chat Buddy"),
  c("Prompting Essentials", "fluency", "Beginner", "Say the task clearly|Give context: who, why, for whom|Show an example|Ask for a format|Set limits: length, tone, reading level|Iterate: closer, but…|Build your own templates", "Prompt Makeover"),
  c("Getting Great Output", "fluency", "Beginner", "Draft, critique, redraft|Ask for 3 options, then mix|Let it interview you first|Long documents|Projects, memory and custom instructions|When to start a fresh chat", "Chat Buddy"),
  c("Research and Fact-Checking", "fluency", "Intermediate", "Why AI makes things up|AI with web search|Reading citations|The two-source rule|Checking numbers and quotes|Deep research tools", "Spot the Hallucination"),
  c("Files, Screenshots and Voice", "fluency", "Beginner", "Ask questions about a PDF|Explain a screenshot|Turn data into a chart|Voice conversations|Translate anything", "File Drop"),
  c("Assistants with Superpowers", "fluency", "Intermediate", "Connectors in plain English|What MCP means for you|Memory: what it remembers|Artifacts: little apps from a chat|Agents that browse and click|Staying in control: approvals", "Tool-Call Viewer"),
  c("Privacy and Safety", "fluency", "Beginner", "What never to paste|Privacy settings that matter|AI scams and voice clones|Sharing chats safely|Family settings", "Safe or Not?"),
  c("Thinking with AI, Not Instead of It", "fluency", "Intermediate", "Over-reliance traps|Make it argue back|Spotting bias|Keeping your own voice|When not to use AI", "Debate Mode"),
  // Work
  c("Core Work Skills", "work", "Beginner", "Emails and messages|Meeting notes and action items|Docs and reports|Spreadsheets and formulas|Slides from an outline|Plans and project tracking|Research briefs", "Office Sim"),
  c("Monday at Acme", "work", "Beginner", "Triage 30 emails before 10am|Prep for the client call|Fix the broken budget sheet|Turn notes into a deck|Write the weekly update", "Office Sim"),
  c("Connectors and MCP for Non-Coders", "work", "Intermediate", "Connect mail, drive, calendar and chat|What the AI can see: permissions|Ask across all your tools|Approving actions safely|Disconnecting and checking history", "MCP Lab"),
  c("Automations Without Code", "work", "Intermediate", "Spot repeatable work|Scheduled AI tasks|Trigger, AI step, action|Zapier, Make and n8n style tools|Test before you trust", "Flow Builder"),
  c("Bringing AI to Your Team", "work", "Advanced", "Writing an AI policy|Reviewing AI work|Measuring time saved|Training coworkers|Shadow-AI risks", "Policy Builder"),
  // Creative
  c("Image Generation", "creative", "Beginner", "Subject, style, light, framing|Editing part of a picture|Keeping a character consistent|Logos, stickers and posters|Copyright and credit", "Picture Maker"),
  c("Video Generation", "creative", "Intermediate", "Thinking in shots|Describing motion and camera|Storyboard to clip|Editing AI clips together|Deepfake rules", "Shot Planner"),
  c("Music, Voice and Podcasts", "creative", "Intermediate", "Describing a song|Lyrics with AI help|AI voices and consent|Podcast scripts and edits", "Beat Describer"),
  c("Writing with AI", "creative", "Beginner", "Brainstorm without losing your voice|Outlines and drafts|Editing passes|Feedback like an editor|Disclosing AI use", "Prompt Makeover"),
  c("Design and Presentations", "creative", "Intermediate", "Decks from an outline|Mockups and wireframes|Brand kits|Making it not look AI-made", "Slide Studio"),
  c("Creator Workflows", "creative", "Intermediate", "Content calendars|One idea, ten formats|Thumbnails and captions|Staying authentic", "Chat Buddy"),
  // Life
  c("Plan Anything", "life", "Beginner", "Trips and itineraries|Meals and grocery lists|Events and parties|Weekly schedules", "Chat Buddy"),
  c("Money Basics with AI", "life", "Beginner", "Building a budget|Bills and fine print explained|Comparing options|Why AI isn't a financial advisor", "Chat Buddy"),
  c("Health Info, Carefully", "life", "Beginner", "A diagnosis in plain words|Questions for your doctor|Red flags: when to get help|Never a replacement for a professional", "Chat Buddy"),
  c("Learn Anything", "life", "Beginner", "Personal tutor mode|Language practice with role-play|Flashcards and quizzes|Explanations at your level", "Tutor Mode"),
  c("Job Hunting", "life", "Intermediate", "Resume and cover letter|Mock interviews by voice|Researching companies|Negotiation practice", "Interview Coach"),
  c("AI for Seniors", "life", "Beginner", "Getting started gently|Scams and voice clones|Health and appointments|Staying connected with family", "Safe or Not?"),
  c("Accessibility and AI", "life", "Beginner", "Reading help and dyslexia tools|Describing images|Focus and planning for ADHD|Voice control", "File Drop"),
  // Educators
  c("Teaching with AI", "edu", "Beginner", "Lesson plans in minutes|Differentiating for every student|Rubrics and feedback|Quizzes and activities", "Chat Buddy"),
  c("Designing for the AI Era", "edu", "Intermediate", "Assignments AI can't shortcut|Teaching students to use AI well|Detection myths|Classroom AI policies", "Policy Builder"),
  c("Running Sparkpath in Class", "edu", "Beginner", "Classes and join codes|Assigning paths|Reading the dashboard|Tutor and safety settings", "Teacher Dashboard"),
  c("Parents' Guide to AI", "edu", "Beginner", "Talking to kids about AI|Family controls|Homework rules at home|Companion bots and wellbeing", "Safe or Not?"),
  // Builders
  c("Vibe Coding 101", "build", "Beginner", "Describe an app, watch it build|One change per ask|Fix bugs by describing them|Make it look good|Deploy to a real link", "Code Lab"),
  c("AI Coding IDEs", "build", "Beginner", "Editor, files and terminal tour|Autocomplete vs chat vs agent|Git in 15 minutes|How Cursor, Copilot and Claude Code work|Picking your tool", "Code Lab"),
  c("Working with Coding Agents", "build", "Intermediate", "Plan before code|Small tasks win|Reading diffs|Tests as guardrails|Steering when it's stuck|Context files: CLAUDE.md, AGENTS.md|Subagents and parallel agents|Reviewing agent pull requests", "Code Lab + Agent Trace"),
  c("MCP Deep Dive", "build", "Intermediate", "Tools, resources and prompts|Connecting servers|Permissions and trust|Build your own MCP server|Test it in the inspector|Publish and share", "MCP Lab"),
  c("Build with the API", "build", "Intermediate", "Your first API call|System prompts|Streaming|Tool use|Structured output|Images in, text out|Caching and cost", "Code Lab"),
  c("RAG: Chat with Your Docs", "build", "Intermediate", "Embeddings in plain terms|Chunking|Search and ranking|Citing sources|When RAG fails", "Code Lab"),
  c("Building Agents", "build", "Advanced", "The agent loop|Designing tools|Memory|Planning multi-step tasks|Multi-agent setups|Human approval steps", "Agent Builder"),
  c("Evals: Does It Actually Work?", "build", "Advanced", "Test sets|Code graders|AI graders and rubrics|Regression checks|Comparing models", "Eval Runner"),
  c("AI Security", "build", "Advanced", "Prompt injection|Data leaks|Tool permissions|Sandboxing agents|Red-teaming your app", "Injection Game"),
  c("Ship It", "build", "Intermediate", "Deploying|Environment variables and keys|Rate limits and costs|Monitoring|Getting users", "Code Lab"),
  // Game Studio
  c("Your First Real Game", "games", "Beginner", "How games actually work|Plan it with an agent|Player and controls|Collisions, score and game over|Juice: feel, sound and polish|Playtest and ship", "Game Studio"),
  c("Build a Platformer with an Agent", "games", "Intermediate", "Gravity and jumping|Levels as data|Enemies and hazards|Camera and bigger worlds|Menus, saving and polish", "Game Studio"),
  c("Making AI-Powered Games", "games", "Intermediate", "What AI adds to a game|Characters that talk|AI as level designer|AI as judge and game master|Safe, fast and fair AI|Ship your AI game", "Game Studio"),
  // How AI works
  c("How Chatbots Think", "how", "Beginner", "Tokens|Predicting the next word|Training vs using|Why it sounds so sure|Context windows", "Token Slicer"),
  c("Models and Modes", "how", "Beginner", "Big vs small models|Reasoning models|Images, audio and video|Open vs closed models|AI on your own device", "Model Compare"),
  c("How Machines Learn", "how", "Intermediate", "Examples in, patterns out|Fine-tuning|Feedback from people|Where bias sneaks in", "Teach-a-Sorter"),
  c("What's New in AI", "how", "All levels", "This month's releases|What changed for you|Try it now|Hype vs real", "Chat Buddy"),
  // Agent Engineering
  c("Context Engineering", "eng", "Intermediate", "What the model actually sees|Budgeting the context window|Just-in-time retrieval vs stuffing|Compaction and summaries|Prompt caching and stable prefixes", "Agent Trace"),
  c("Tool Design for Agents", "eng", "Intermediate", "Tools are an interface for models|Names, descriptions and schemas|Errors the model can fix|Safe and idempotent tools|Too many tools: search and load on demand", "Agent Trace"),
  c("Loop Engineering", "eng", "Advanced", "Anatomy of an agent loop|Stop conditions and budgets|Errors as feedback|Plan, act, reflect|Long-running agents and checkpoints|Humans in the loop", "Agent Trace"),
  c("Graph Engineering", "eng", "Advanced", "Workflows vs agents|Nodes, edges and state|Routing and branches|Fan-out and fan-in|Loops with exits|Durable, resumable runs", "Graph Runner"),
  c("Agent Memory", "eng", "Intermediate", "Short-term vs long-term memory|Memory files and notes|Retrieval memory|What to forget", "Agent Trace"),
  c("Agent Sandboxes", "eng", "Advanced", "Why agents need a sandbox|Containers, VMs and microVMs|Filesystem and network rules|Secrets the agent never sees|Browser and computer-use sandboxes", "Agent Trace"),
  c("Guardrails", "eng", "Advanced", "Layers of defense|Input checks and prompt-injection defense|Output checks and validation|Permissions and approvals|Classifiers and monitors|Red-teaming your guardrails", "Agent Trace"),
  c("Multi-Agent Systems", "eng", "Advanced", "When one agent isn't enough|Orchestrator and workers|Subagents and context isolation|Handoffs and shared state|Verifiers and judges|Cost and failure modes", "Graph Runner"),
  c("Agent Evals and Observability", "eng", "Advanced", "Traces and spans|Task-level evals for agents|Grading trajectories|Regression suites in CI|Watching agents in production", "Agent Trace"),
  c("Computer-Use and Browser Agents", "eng", "Advanced", "How computer-use agents see and click|Browser agents vs APIs|Making them reliable|Safety on the open web", "Agent Trace"),
  c("Agent Protocols", "eng", "Intermediate", "MCP in production|Remote MCP servers and OAuth|Agent-to-agent protocols|Skills and plugins|Choosing what to use", "MCP Lab"),
  c("Agents in Production", "eng", "Advanced", "Model routing and fallbacks|Latency and streaming|Cost control|Rate limits and queues|Incidents and rollbacks", "Agent Trace"),
  // AI in Your Field
  c("AI in Finance", "field", "Intermediate", "Where AI fits in finance work|Reading filings and earnings calls|Building and checking a model|Risk, fraud and compliance|Explaining numbers to people", "Spreadsheet Lab"),
  c("Coding Agents for Excel", "field", "Intermediate", "Why a coding agent beats copy-paste|Formulas the agent writes, you verify|Cleaning messy data with Python|Automating workbooks with scripts|Building a reusable report", "Spreadsheet Lab"),
  c("AI in Accounting", "field", "Intermediate", "Close, reconcile, repeat|Matching transactions with AI|Variance explanations that hold up|Audit trails and review|What stays with the accountant", "Spreadsheet Lab"),
  c("AI for Data Analysis", "field", "Intermediate", "Asking a good data question|SQL with an AI partner|Notebooks and charts with an agent|Checking the analysis|Telling the story with data", "Code Lab"),
  c("AI in Marketing", "field", "Beginner", "Research before you write|Briefs, variants and testing|Brand voice and consistency|Measuring what worked|Ethics: disclosure and claims", "Prompt Makeover"),
  c("AI in Sales", "field", "Beginner", "Account research in minutes|Outreach that sounds like you|Call prep and follow-up|Keeping the CRM honest|Where AI hurts deals", "Office Sim"),
  c("AI in Consulting", "field", "Intermediate", "Framing the problem|Desk research and synthesis|Slides that make one point|Checking numbers and sources|Client data and confidentiality", "Prompt Makeover"),
  c("AI in Product Management", "field", "Intermediate", "From feedback pile to themes|Writing specs with AI|Prototyping without engineers|Prioritising with evidence|Shipping AI features responsibly", "Office Sim"),
  c("AI in Law", "field", "Intermediate", "What AI can and can't do in law|Research without fake citations|Contract review and redlines|Confidentiality and privilege|Plain-language for clients", "Compare"),
  c("AI in Healthcare", "field", "Intermediate", "Where AI shows up in care|Notes, letters and admin|Reading research carefully|Bias, safety and the human check|Patient privacy", "Compare"),
  c("AI in Scientific Research", "field", "Intermediate", "Literature search and reading|Coding analyses with an agent|Lab notes and protocols|Reproducibility and honesty|Writing and peer review", "Code Lab"),
  c("AI in Biology and Biotech", "field", "Advanced", "Proteins, sequences and models|Using bio tools with an agent|Designing experiments with AI|Limits and validation|Biosafety and responsibility", "Code Lab"),
  c("AI in Engineering and Design", "field", "Intermediate", "Specs, standards and AI|Calculations you can trust|Scripting CAD and simulations|Design reviews with AI|Safety-critical limits", "Code Lab"),
  c("AI in Journalism and Media", "field", "Beginner", "Research and interviews|Verifying what you find|Drafting and editing|Spotting synthetic media|Disclosure and trust", "Real or Fake"),
  c("AI in HR and Recruiting", "field", "Beginner", "Job posts that attract the right people|Screening without bias|Interview kits|Onboarding and policies|Employee data and fairness", "Office Sim"),
  c("AI in Operations and Supply Chain", "field", "Intermediate", "Mapping the process first|Forecasting demand with AI|Vendor and contract analysis|Automating handoffs|When the model is wrong", "Spreadsheet Lab"),
  c("AI in Real Estate", "field", "Beginner", "Listings and descriptions|Market research and comps|Documents and disclosures|Client communication|Fair housing and accuracy", "Prompt Makeover"),
  c("AI for Economics and Policy", "field", "Intermediate", "Finding and cleaning public data|Running analyses with an agent|Reading papers critically|Writing policy memos|Uncertainty and honest claims", "Code Lab"),
  c("AI for Startups and Founders", "field", "Intermediate", "Validating an idea fast|A one-person team with agents|Pitch, deck and investor research|Customer support at scale|What not to automate", "Agent Builder"),
  c("AI in Design and Architecture", "field", "Beginner", "Mood boards and concepts|Iterating on images responsibly|Codes, specs and documents|Presenting to clients|Credit, copyright and originality", "Picture Maker"),
  // Society
  c("AI and the World", "society", "Beginner", "Jobs and the future of work|Copyright and creators|Energy and environment|Laws around the world", "Debate Mode"),
  c("Fairness and Bias", "society", "Intermediate", "Where bias comes from|Testing for it|Real cases|What fair even means", "Teach-a-Sorter"),
  c("Deepfakes and Truth", "society", "Beginner", "How fakes are made|Spotting them|Elections and news|If you're targeted", "Real or AI?"),
  c("AI Safety Basics", "society", "Intermediate", "What alignment means|How AI can be misused|How labs test models|Your role", "Debate Mode"),
];

export const ROLES: [string, string][] = [
  ["Marketing", "Campaign briefs · ad variants · audience research"],
  ["Sales", "Account research · outreach drafts · call prep"],
  ["Customer support", "Reply drafts · help articles · ticket triage"],
  ["HR and recruiting", "Job posts · interview kits · onboarding docs"],
  ["Finance and accounting", "Spreadsheet formulas · variance notes · invoice checks"],
  ["Operations", "Process docs · checklists · vendor comparisons"],
  ["Project managers", "Plans · status updates · risk logs"],
  ["Managers and leaders", "1:1 prep · feedback drafts · team updates"],
  ["Small business owners", "Website copy · social posts · simple bookkeeping"],
  ["Teachers", "Lesson plans · rubrics · parent emails"],
  ["Healthcare admin", "Scheduling · patient letters · policy summaries"],
  ["Legal and compliance", "Contract summaries · policy checks · plain-language rewrites"],
];

export const courseBySlug = (slug: string) => COURSES.find((x) => x.slug === slug);
export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id)!;
export const bandById = (id: Band) => BANDS.find((b) => b.id === id)!;
export const courseColor = (course: Course) =>
  course.band ? bandById(course.band).color : subjectById(course.subject).color;
export const isKids = (course: Course) => course.subject === "kids" && course.band !== "teens";
