import { AITool, ToolCategory, Chapter, Resource } from './types';

export const USEFUL_RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'OpenAI Prompt Engineering Guide',
    description: 'The official documentation from OpenAI covering strategies like Chain-of-Thought and Few-Shot prompting.',
    url: 'https://platform.openai.com/docs/guides/prompt-engineering',
    type: 'Guide'
  },
  {
    id: 'r2',
    title: 'Anthropic Prompt Library',
    description: 'A massive collection of optimized prompts for Claude, categorized by use case (coding, writing, logic).',
    url: 'https://docs.anthropic.com/en/prompt-library/library',
    type: 'Library'
  },
  {
    id: 'r3',
    title: 'Google Gemini API Cookbook',
    description: 'Code snippets and examples for using the Gemini API, including multimodal use cases.',
    url: 'https://github.com/google-gemini/cookbook',
    type: 'Reference'
  },
  {
    id: 'r4',
    title: 'Learn Prompting',
    description: 'A comprehensive free course taking you from beginner to advanced prompt engineering concepts.',
    url: 'https://learnprompting.org/',
    type: 'Course'
  },
  {
    id: 'r5',
    title: 'Awesome ChatGPT Prompts',
    description: 'One of the most popular GitHub repositories containing hundreds of community-contributed prompts.',
    url: 'https://github.com/f/awesome-chatgpt-prompts',
    type: 'Library'
  },
  {
    id: 'r6',
    title: 'Midjourney Documentation',
    description: 'The definitive reference for image generation parameters, styling, and commands.',
    url: 'https://docs.midjourney.com/',
    type: 'Reference'
  }
];

export const AI_TOOLS: AITool[] = [
  // --- Text & General ---
  {
    id: '1',
    name: 'Google Gemini',
    description: 'The state-of-the-art multimodal model. Excellent for large context windows (up to 2M tokens) and complex reasoning.',
    category: ToolCategory.TEXT,
    url: 'https://gemini.google.com',
    pricing: 'Freemium',
    isIntegrated: true,
  },
  {
    id: '2',
    name: 'ChatGPT (OpenAI)',
    description: 'The industry benchmark. Features the "o1" reasoning model and widespread third-party integration.',
    category: ToolCategory.TEXT,
    url: 'https://chat.openai.com',
    pricing: 'Freemium',
  },
  {
    id: '8',
    name: 'Claude 3.5 Sonnet',
    description: 'Renowned for naturalistic writing style and superior coding capabilities. Less prone to "AI-speak".',
    category: ToolCategory.TEXT,
    url: 'https://claude.ai',
    pricing: 'Freemium',
  },
  
  // --- Integration & Dev Tools ---
  {
    id: '15',
    name: 'LangChain',
    description: 'The standard framework for chaining LLM calls together to build complex applications.',
    category: ToolCategory.INTEGRATION,
    url: 'https://www.langchain.com',
    pricing: 'Open Source',
    isIntegrated: true,
  },
  {
    id: '22',
    name: 'Vercel AI SDK',
    description: 'Build AI-powered user interfaces in React/Next.js with streaming built-in.',
    category: ToolCategory.INTEGRATION,
    url: 'https://sdk.vercel.ai/docs',
    pricing: 'Open Source',
    isIntegrated: true,
  },
  {
    id: '25',
    name: 'Pinecone',
    description: 'Long-term memory for AI. A vector database essential for RAG (Retrieval Augmented Generation) applications.',
    category: ToolCategory.INTEGRATION,
    url: 'https://www.pinecone.io/',
    pricing: 'Freemium',
  },
  {
    id: '16',
    name: 'Hugging Face',
    description: 'The open-source hub. Download models to run locally or use their inference API.',
    category: ToolCategory.INTEGRATION,
    url: 'https://huggingface.co',
    pricing: 'Freemium',
    isIntegrated: true,
  },

  // --- Coding ---
  {
    id: '9',
    name: 'Cursor',
    description: 'A fork of VS Code with native AI integration. It can index your local codebase for context-aware answers.',
    category: ToolCategory.CODING,
    url: 'https://cursor.sh',
    pricing: 'Freemium',
  },
  {
    id: '26',
    name: 'v0.dev',
    description: 'Generative UI system by Vercel. describe an interface and it generates the React/Tailwind code instantly.',
    category: ToolCategory.CODING,
    url: 'https://v0.dev',
    pricing: 'Freemium',
  },

  // --- Image & Video ---
  {
    id: '3',
    name: 'Midjourney',
    description: 'The gold standard for artistic, high-fidelity image generation. Accessed via Discord.',
    category: ToolCategory.IMAGE,
    url: 'https://www.midjourney.com',
    pricing: 'Paid',
  },
  {
    id: '6',
    name: 'Google Veo',
    description: 'Generates high-definition 1080p video clips with consistent physics and lighting.',
    category: ToolCategory.VIDEO,
    url: 'https://deepmind.google/technologies/veo/',
    pricing: 'Paid',
  },
  {
    id: '27',
    name: 'Replicate',
    description: 'Run open-source models (like Flux or Llama) with a single line of code via API.',
    category: ToolCategory.INTEGRATION,
    url: 'https://replicate.com',
    pricing: 'Paid',
  },
];

export const BOOK_CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    title: 'Chapter 1: The Foundations of Control',
    subtitle: 'From guessing to engineering.',
    content: [
      {
        heading: 'The 4 Pillars of Context',
        text: 'Every effective prompt, regardless of the task, requires four structural pillars: Role, Task, Context, and Format. Without these, the AI guesses.',
        basicPrompt: "Write a marketing email for my coffee shop.",
        expertPrompt: "Act as a Senior Copywriter [Role]. Write a promotional email for 'BeanThere', a high-end specialty coffee shop in Seattle [Context]. We are launching a new 'Volcanic Roast' from Guatemala. The goal is to drive pre-orders [Task]. Tone: Sophisticated but warm. Format: HTML structure with a catchy subject line [Format].",
        tip: 'Think of the AI as a brilliant intern on their first day. They have all the knowledge in the world but zero context about your specific company.'
      },
      {
        heading: 'Few-Shot Prompting',
        text: 'The single most effective way to improve performance is to provide examples (shots) of what you want.',
        basicPrompt: "Convert these slang phrases to professional English.",
        expertPrompt: "Convert the following slang phrases into formal corporate English.\n\nExample 1:\nInput: 'Hey, fix this.'\nOutput: 'Please address this issue at your earliest convenience.'\n\nExample 2:\nInput: 'I'm out of here.'\nOutput: 'I will be departing for the day.'\n\nInput: 'This idea is garbage.'\nOutput:"
      }
    ],
    motivation: "Congratulations on mastering the fundamentals! You have unlocked the mindset of a Prompt Engineer. Walk with confidence, knowing you can now direct the most powerful intelligence on the planet.",
    recommendedTools: ['1', '2', '8']
  },
  {
    id: 'writing',
    title: 'Chapter 2: Writing & Content Creation',
    subtitle: 'For Marketers, Authors, and Communicators.',
    content: [
      {
        heading: 'The Persona & Tone Shift',
        text: 'Generic AI writing is recognizable because it lacks a specific viewpoint. By assigning a detailed persona, you force the model to access specific subsets of its vocabulary.',
        basicPrompt: "Write a blog post about why remote work is good.",
        expertPrompt: "Adopt the persona of a contrarian Tech Journalist writing for Wired Magazine. Write an opinion piece arguing that 'Hybrid Work' is actually harder than fully remote or fully office work. Use punchy, short sentences. Avoid clichés like 'new normal'. focus on the psychological toll of context switching.",
        tip: 'If the output feels dry, tell the model: "Write as if you are explaining this to a friend over dinner."'
      },
      {
        heading: 'Audience Adaptation',
        text: 'The same information needs to be presented differently depending on who is reading.',
        basicPrompt: "Explain inflation.",
        expertPrompt: "Explain the concept of inflation to three different audiences:\n1. A 5-year-old (use a lemonade stand analogy).\n2. A college student (use economic terms like purchasing power).\n3. A PhD Economist (discuss supply shocks and monetary policy).\nKeep each explanation under 100 words."
      }
    ],
    motivation: "Well done. You are no longer just asking for text; you are sculpting narratives. Your words now carry the weight of authority and the precision of an expert. Go forth and create with impact!",
    recommendedTools: ['8', '2', '1']
  },
  {
    id: 'business',
    title: 'Chapter 3: Business & Strategy',
    subtitle: 'For Executives, Managers, and Analysts.',
    content: [
      {
        heading: 'Strategic Analysis (The Consultant Persona)',
        text: 'Use AI to simulate high-level consulting frameworks. It can be an unbiased sparring partner for strategy.',
        basicPrompt: "What should I do for my business strategy?",
        expertPrompt: "Act as a Strategy Consultant from McKinsey. Conduct a SWOT analysis for a new subscription-based meal prep service targeting busy parents. After the analysis, propose 3 strategic initiatives prioritized by 'Impact vs. Effort'. Output the result as a Markdown table.",
        tip: 'Ask the AI to critique its own plan: "After generating this, list 3 reasons why this plan might fail."'
      },
      {
        heading: 'Cold Outreach & Sales',
        text: 'Personalization at scale is the key to modern sales.',
        basicPrompt: "Write a sales email to a potential client.",
        expertPrompt: "Write a cold outreach email to a CTO of a Series B FinTech startup. \nValue Prop: Our software reduces AWS cloud costs by 30%.\nPain Point: Mention the pressure to extend runway in the current economy.\nCall to Action: A low-friction 'Is this a priority for you right now?'\nKeep it under 75 words. No fluff."
      }
    ],
    motivation: "Excellent work. You have equipped yourself with a boardroom advisor available 24/7. With these tools, you are ready to lead with data-backed confidence and strategic clarity. Success is yours to claim.",
    recommendedTools: ['2', '1']
  },
  {
    id: 'coding',
    title: 'Chapter 4: Software Engineering',
    subtitle: 'For Developers, Data Scientists, and Architects.',
    content: [
      {
        heading: 'The "Fix & Explain" Pattern',
        text: 'Don\'t just paste an error. Provide the context, the code, and the goal. Ask for an explanation to learn from the bug.',
        basicPrompt: "Fix this code: [Code Paste]",
        expertPrompt: "I am encountering a 'Race Condition' in this React `useEffect` hook. \n[Paste Code]\n\n1. Explain why the race condition occurs.\n2. Rewrite the code to use an `AbortController` or cleanup function.\n3. Add comments explaining the fix."
      },
      {
        heading: 'Architecture & System Design',
        text: 'Use AI to brainstorm architectural trade-offs before you write a single line of code.',
        basicPrompt: "How should I build a chat app?",
        expertPrompt: "Act as a Senior System Architect. I need to design a real-time chat application for 100k concurrent users.\nCompare the following technologies:\n1. WebSockets (Socket.io)\n2. Server-Sent Events (SSE)\n3. Long Polling\n\nCreate a comparison table based on: Latency, Battery Usage (Mobile), and Server Load. Recommend the best stack for a mobile-first approach."
      }
    ],
    motivation: "You are now more than a coder; you are an architect. You have the power to debug faster, design smarter, and build the future with an AI pair programmer by your side. Happy coding!",
    recommendedTools: ['9', '8', '26']
  },
  {
    id: 'education',
    title: 'Chapter 5: Education & Learning',
    subtitle: 'For Students, Teachers, and Lifelong Learners.',
    content: [
      {
        heading: 'The Socratic Tutor',
        text: 'Instead of asking for the answer, ask the AI to guide you to the answer. This promotes deep learning.',
        basicPrompt: "What is the answer to this math problem?",
        expertPrompt: "Act as a Socratic Math Tutor. I am stuck on this Calculus problem: [Insert Problem]. \nDo NOT give me the solution. Instead, ask me a guiding question that will help me realize the first step. Continue this method until I solve it."
      },
      {
        heading: 'Study Plan Generation',
        text: 'Create personalized curriculums based on your time constraints.',
        basicPrompt: "How do I learn Python?",
        expertPrompt: "Create a 4-week intensive study plan for learning Python for Data Analysis. I have 2 hours per day. \nWeek 1: Basics.\nWeek 2: Pandas/NumPy.\nWeek 3: Visualization.\nWeek 4: Capstone Project.\nProvide links to free resources for each day's topic."
      }
    ],
    motivation: "Knowledge is power, and you now hold the key to accelerated learning. With this mindset, no subject is too complex, and no skill is out of reach. Your potential is limitless.",
    recommendedTools: ['1', '2']
  },
  {
    id: 'creative',
    title: 'Chapter 6: Creative Arts & Multimodal',
    subtitle: 'For Designers, Artists, and Filmmakers.',
    content: [
      {
        heading: 'Midjourney/Image Generation',
        text: 'Order matters in image prompting: Subject + Medium + Environment + Lighting + Color + Mood + Composition.',
        basicPrompt: "A cool cyber robot.",
        expertPrompt: "/imagine prompt: A portrait of a rusty cyberpunk robot [Subject] reading a newspaper on a rainy Tokyo street [Environment], oil painting style [Medium], neon lights reflecting in puddles [Lighting], melancholic atmosphere [Mood], cinematic composition, highly detailed, 8k --ar 16:9"
      },
      {
        heading: 'Video Prompting (Google Veo/Sora)',
        text: 'For video, you must describe the *motion* and the *camera physics*.',
        basicPrompt: "A car driving fast.",
        expertPrompt: "Cinematic drone shot [Camera Angle], tracking a vintage red Ferrari driving along the Amalfi Coast [Subject]. Golden hour lighting [Lighting]. The camera swoops down low near the water. High speed, motion blur on the background, crystal clear focus on the car. 60fps."
      }
    ],
    motivation: "Your imagination is the only limit. You have mastered the language of creation. Go forth and fill the world with art, stories, and visions that have never been seen before. You are ready.",
    recommendedTools: ['3', '6', '27']
  },
  {
    id: 'agents',
    title: 'Chapter 7: Agents & RAG',
    subtitle: 'The Frontier: Autonomous Loops & External Knowledge.',
    content: [
      {
        heading: 'Retrieval Augmented Generation (RAG)',
        text: 'Advanced AI systems don\'t rely on training data alone. They look up fresh facts. Your prompt must instruct the AI on how to use provided context.',
        basicPrompt: "Answer this question using the documents.",
        expertPrompt: "You are a helpful assistant. Use ONLY the following Context Snippets to answer the user's question. \n\nContext: [Insert retrieved text from Vector DB]\n\nQuestion: [User Query]\n\nRules:\n1. If the answer is not in the Context, say 'I don't know'.\n2. Cite the specific snippet ID used for the answer."
      },
      {
        heading: 'Agentic Workflows',
        text: 'Agents differ from Chatbots because they can use tools. You must define the tools clearly.',
        basicPrompt: "Find the price of BTC and email it to me.",
        expertPrompt: "Goal: Retrieve BTC price and notify user.\n\nTools Available:\n1. `getPrice(ticker)`\n2. `sendEmail(to, subject, body)`\n\nPlan:\n1. Call `getPrice('BTC')`.\n2. Observe output.\n3. Format email body with current date and price.\n4. Call `sendEmail`.\n\nExecute step-by-step."
      }
    ],
    motivation: "You have reached the summit. You are no longer just prompting; you are orchestrating intelligent systems. The future of automation is in your hands. Build something extraordinary.",
    recommendedTools: ['15', '25', '22']
  }
];