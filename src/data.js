import docchatImage from './assets/docchat.webp';
import movieSentimentImage from './assets/moviesentiment.webp';
import educhainImage from './assets/educhain.webp';

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
];

export const contact = {
  email: 'amala2627@gmail.com',
  linkedin: 'https://linkedin.com/in/cryptadiar',
  github: 'https://github.com/amalcrypt',
};

export const stack = ['LangChain', 'LangGraph', 'OpenAI'];

// Scripted run shown in the hero console. `node` is the graph node lit up during each step.
export const agentRun = {
  nodes: ['Input', 'Planner', 'Tools', 'Output'],
  steps: [
    { type: 'goal', node: 0, text: 'Compare top agent frameworks and draft a short report' },
    { type: 'plan', node: 1, text: 'Split into: search → extract features → compare → write' },
    { type: 'tool', node: 2, text: 'web_search(query="best agent frameworks")' },
    { type: 'observe', node: 1, text: '8 sources found · extracting key features…' },
    { type: 'tool', node: 2, text: 'write_report(format="markdown", sections=4)' },
    { type: 'done', node: 3, text: 'Report ready · 6 steps · 2 tool calls · 3.8s' },
  ],
};

// The first project is shown as a featured case study; `howItWorks` and `note` are optional.
export const projects = [
  {
    title: 'DocChat',
    subtitle: 'A RAG assistant that answers questions only from the documents you upload, with sources for every answer.',
    features: ['FastAPI', 'Next.js', 'LangChain', 'ChromaDB', 'BM25', 'OpenAI'],
    link: 'https://amalbinu-docchat.hf.space/',
    code: 'https://github.com/amalcrypt/Docchat',
    image: docchatImage,
    howItWorks: [
      {
        label: 'Index',
        text: 'Each file is split into ~1,000-character chunks and stored twice: in ChromaDB for meaning search (local bge-large embeddings) and in a BM25 index for exact words.',
      },
      {
        label: 'Retrieve',
        text: 'A question pulls the top 5 chunks from each index, merged without duplicates.',
      },
      {
        label: 'Answer',
        text: 'The chunks and recent chat history go to OpenAI with one rule: answer only from this context. The reply streams back with its sources.',
      },
    ],
    note: 'Runs on a free Hugging Face Space, so the first load can take a moment to wake up.',
  },
  {
    title: 'Movie Sentiment Analysis',
    subtitle: 'An AI-powered tool to analyze movie reviews and sentiments.',
    features: ['NLP', 'Sentiment Analysis', 'Machine Learning'],
    link: 'https://moviesentimentanalaysis.vercel.app/',
    code: 'https://github.com/amalcrypt/moviesentimentanalaysis',
    image: movieSentimentImage,
  },
  {
    title: 'Educhain',
    subtitle: 'A decentralized certificate validation system using blockchain.',
    features: ['Smart Contracts', 'Immutable Records', 'Instant Verification'],
    link: 'https://liveeduchain.vercel.app/',
    code: 'https://github.com/amalcrypt/liveeduchain',
    image: educhainImage,
  },
];

export const processSteps = [
  {
    title: 'Understand',
    description: 'Turn a goal, its context, and its constraints into a clear objective the agent can act on.',
    code: 'parse(goal)',
  },
  {
    title: 'Plan',
    description: 'Break the objective into steps and pick the right tools, data, and sub-agents for each one.',
    code: 'plan(steps)',
  },
  {
    title: 'Act',
    description: 'Call tools, APIs, and other agents to carry out each step, keeping state along the way.',
    code: 'call(tool)',
  },
  {
    title: 'Reflect',
    description: 'Check the results, recover from errors, and loop back until the goal is actually met.',
    code: 'evaluate(result)',
  },
];

// Career timeline, oldest first. `current` marks the present role with the accent dot.
export const journey = [
  {
    period: 'Aug 2024 – May 2026',
    title: 'Master of Computer Applications (MCA)',
    place: 'Adi Shankara Institute of Engineering and Technology',
    text: 'Built Educhain and Movie Sentiment Analysis along the way.',
    tags: ['Full-stack', 'Machine Learning', 'Blockchain'],
  },
  {
    period: 'Jun 2026 – Dec 2026',
    title: 'AI Engineer Intern',
    place: 'NGXP Technologies',
    text: 'Built RAG pipelines for semantic search and question answering, and designed agent workflows with planning, routing and memory.',
    tags: ['Python', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    period: 'Dec 2026 – Present',
    title: 'Agentic AI Engineer',
    place: 'NGXP Technologies · Full-time',
    text: 'Stayed on full-time to build LangGraph agents, RAG pipelines over company documents, and Text-to-SQL that lets people query databases in plain English.',
    tags: ['LangGraph', 'RAG', 'Text-to-SQL'],
    current: true,
  },
];

export const skills = [
  {
    name: 'LangChain',
    role: 'Framework',
    install: 'pip install langchain',
    items: ['Chains & Prompt Templates', 'Tool Integration', 'Retrieval-Augmented Generation', 'Agent Memory'],
  },
  {
    name: 'LangGraph',
    role: 'Orchestration',
    install: 'pip install langgraph',
    items: ['Stateful Agent Workflows', 'Multi-Agent Orchestration', 'Checkpointing', 'Human-in-the-Loop'],
  },
  {
    name: 'OpenAI',
    role: 'Models',
    install: 'pip install openai',
    items: ['GPT Models', 'Function Calling', 'Structured Outputs', 'Embeddings'],
  },
];

export const facts = [
  { label: 'Focus', value: 'Autonomous agents, multi-agent systems, RAG' },
  { label: 'Stack', value: stack.join(', ') },
  { label: 'Currently', value: 'Open to roles & freelance projects' },
];
