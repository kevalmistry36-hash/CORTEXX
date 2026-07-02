import { Course, AITool, StudentProject, LiveClass, EventItem, LeaderboardUser, UserProfile } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Keval Mistry',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  xp: 1450,
  streak: 5,
  coins: 420,
  learningHours: 24.5,
  completedCoursesCount: 2,
  rank: 12,
  skills: ['Prompt Engineering', 'Leonardo AI Art', 'n8n Workflow Automation', 'HeyGen Video Creation'],
  badges: [
    { id: '1', name: 'First Sync', icon: '⚡', description: 'Completed your first AI interaction' },
    { id: '2', name: 'Prompt Wizard', icon: '🪄', description: 'Created 10 high-quality prompt templates' },
    { id: '3', name: 'Automation Architect', icon: '⚙️', description: 'Built an n8n integration' },
  ]
};

export const COURSES: Course[] = [
  {
    id: 'f-1',
    title: 'Foundation AI Course',
    category: 'AI Basics',
    instructor: 'Dr. Vivek Sharma',
    rating: 4.8,
    studentsCount: 340,
    duration: '1 Month',
    lessonsCount: 8,
    xpValue: 300,
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    description: 'Perfect entry point for learners starting their AI journey. Build confidence with guided, hands-on practice. Ideal for students and first-time AI users.',
    lessons: [
      {
        id: 'l1',
        title: 'Introduction to Artificial Intelligence',
        duration: '12:45',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'In this lesson, we explore the origins of AI, the difference between Machine Learning and Deep Learning, and how modern generative AI works.',
        transcript: 'Welcome to Cortexx AI Institute. AI is transforming every industry. Today we discuss generative models...'
      },
      {
        id: 'l2',
        title: 'The Art of Prompt Engineering',
        duration: '15:20',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'Learn the core frameworks of prompt engineering (ROLE, TASK, CONTEXT, CONSTRAINTS) to generate world-class outputs from any model.',
        transcript: 'Prompting is not just talking to a machine. It is defining constraints and structured formats...'
      },
      {
        id: 'l3',
        title: 'Gemini and Google AI Studio Exploration',
        duration: '18:10',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'Get started with Google AI Studio. Learn to build custom prompt styles, leverage temperature controls, and system parameters.',
        transcript: 'Google AI Studio is the direct developer portal to Gemini 2.5 and 3.5. Let us configure custom system instructions...'
      }
    ]
  },
  {
    id: 'p-1',
    title: 'Professional AI Course',
    category: 'AI Workflows',
    instructor: 'Karan Shah, AI Lead',
    rating: 4.9,
    studentsCount: 520,
    duration: '1.5 Months',
    lessonsCount: 15,
    xpValue: 600,
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=400&q=80',
    description: 'Broader practical exposure to modern AI workflows. Designed for learners who want stronger applied skills in text, image, and video generation.',
    lessons: [
      {
        id: 'pl1',
        title: 'Visual Masterclass with Leonardo AI & Midjourney',
        duration: '22:15',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        summary: 'Master lighting, cinematic camera prompts, and style transfers using Leonardo AI and Midjourney.',
        transcript: 'Visual AI requires understanding aspect ratios, guidance scales, and style references...'
      },
      {
        id: 'pl2',
        title: 'Advanced AI Video Production: HeyGen & ElevenLabs',
        duration: '25:40',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        summary: 'Generate high-converting marketing videos with virtual avatars and realistic voiceovers.',
        transcript: 'HeyGen avatars and ElevenLabs audio allow complete automation of video workflows...'
      }
    ]
  },
  {
    id: 'a-1',
    title: 'Master Automation with n8n',
    category: 'AI Coding & Automation',
    instructor: 'Aman Patel, CTO',
    rating: 4.95,
    studentsCount: 280,
    duration: 'Flexible',
    lessonsCount: 12,
    xpValue: 1000,
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80',
    description: 'Advanced automation-focused learning pathway. Best for serious builders and workflow-oriented users. Create agents and link apps together.',
    lessons: [
      {
        id: 'al1',
        title: 'Setting up Self-Hosted n8n & API Integrations',
        duration: '28:10',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        summary: 'Install n8n, authenticate API keys, and map webhook triggers for high-volume automated routing.',
        transcript: 'Welcome to Advanced Automation. Today we host our own n8n instance and connect Google Sheets with Gemini...'
      },
      {
        id: 'al2',
        title: 'Creating Autonomous AI Agents with LangChain & n8n',
        duration: '34:50',
        videoUrl: 'https://www.w3schools.com/html/movie.mp4',
        summary: 'Implement autonomous agents that can query search engines, check weather, write code, and update Firestore.',
        transcript: 'Agents use tools. We will construct a dynamic routing node that executes conditional tasks...'
      }
    ]
  },
  {
    id: 's-1',
    title: 'Teacher AI Training Workshop',
    category: 'Special Programs',
    instructor: 'Cortexx Core Faculty',
    rating: 5.0,
    studentsCount: 450,
    duration: '2 Hours',
    lessonsCount: 1,
    xpValue: 150,
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=400&q=80',
    description: '2-hour intensive workshop designed for educators who want faster lesson creation, modern AI adoption, and automated quiz generators using Google AI Studio.',
    lessons: [
      {
        id: 'sl1',
        title: 'Classroom Productivity in 10 Minutes',
        duration: '120:00',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'Complete guide for teachers to construct comprehensive syllabus materials, quizzes, and slides in minutes.',
        transcript: 'Today we will look at how teachers can harness Kimi Slides, NotebookLM, and ChatGPT for curriculum design...'
      }
    ]
  }
];

export const AI_TOOLS: AITool[] = [
  {
    id: 't-chatgpt',
    name: 'ChatGPT',
    category: 'Conversational LLM',
    description: 'The industry-standard conversational model from OpenAI for text expansion, outlining, coding, and logical tasks.',
    logo: '🤖',
    rating: 4.8,
    tutorialUrl: 'https://youtube.com',
    promptTemplates: [
      { title: 'Socrates Method Teacher', prompt: 'I want you to act as a Socratic teacher. Help me explore a concept by asking questions.', useCase: 'Education' },
      { title: 'Resume Optimizer', prompt: 'Analyze this job description and update my resume experience section to highlight key matching skills.', useCase: 'Career' }
    ],
    projects: [
      { title: 'Build a Personal Finance Coach', complexity: 'Medium', steps: ['Define custom instructions', 'Create system guidelines', 'Feed mock transaction sheet', 'Test boundary queries'] }
    ],
    exercises: [
      { question: 'Create a prompt that forces ChatGPT to output strictly valid JSON without any markdown ticks.', solutionPattern: 'Ensure you include "Output strictly valid JSON" and select JSON mode or schema constraints.' }
    ]
  },
  {
    id: 't-gemini',
    name: 'Google Gemini & AI Studio',
    category: 'Multimodal AI',
    description: 'Google’s advanced multimodal intelligence platform featuring giant context windows up to 2 million tokens.',
    logo: '✨',
    rating: 4.9,
    tutorialUrl: 'https://youtube.com',
    promptTemplates: [
      { title: '2 Million Token Analyzer', prompt: 'Read this entire textbook and find logical gaps or contradictions across chapter 2 and chapter 15.', useCase: 'Research' },
      { title: 'Multimodal Image to Tailwind CSS', prompt: 'Here is a screenshot of a dashboard. Code it using React 18, TypeScript, and Tailwind CSS. Keep it elegant.', useCase: 'Web Dev' }
    ],
    projects: [
      { title: 'AI Assistant for Legal Documents', complexity: 'High', steps: ['Upload 5 contract drafts', 'Construct search grounding queries', 'Configure AI Studio system instructions'] }
    ],
    exercises: [
      { question: 'Explain how the Temperature parameter affects Gemini outputs in Google AI Studio.', solutionPattern: 'Higher temperature yields creative, varied text; lower temperature makes it deterministic.' }
    ]
  },
  {
    id: 't-leonardo',
    name: 'Leonardo AI',
    category: 'Image Generation',
    description: 'Premium canvas, motion generator, and absolute control suite for game design assets, realistic portraits, and digital art.',
    logo: '🎨',
    rating: 4.9,
    tutorialUrl: 'https://youtube.com',
    promptTemplates: [
      { title: 'Cinematic Game Asset', prompt: 'Cinematic photo of an ancient steampunk key, glowing orange crystal core, volumetric lighting, dark moody background, highly detailed 8k', useCase: 'Art' },
      { title: 'Cyberpunk Portal', prompt: 'Futuristic glowing brain neural network portal, neon orange energy swirls, glassmorphism UI background, 3d rendering, Unreal Engine 5', useCase: 'Art' }
    ],
    projects: [
      { title: 'Create a Complete Board Game Asset Pack', complexity: 'Medium', steps: ['Create stylistic custom preset model', 'Generate 12 item card illustrations', 'Apply image-to-image color harmony'] }
    ],
    exercises: [
      { question: 'What does the Guidance Scale do in Leonardo AI?', solutionPattern: 'Determines how strictly the model adheres to your prompt. Standard is 7-9.' }
    ]
  },
  {
    id: 't-n8n',
    name: 'n8n Automation',
    category: 'Workflows & Agents',
    description: 'Fair-code node-based visual workflow automation tool to connect any API with custom AI models seamlessly.',
    logo: '⚙️',
    rating: 4.95,
    tutorialUrl: 'https://youtube.com',
    promptTemplates: [
      { title: 'Auto-reply Email Assistant', prompt: 'Receive email via Gmail trigger, analyze sentiment, craft matching professional response using Gemini, and save as draft.', useCase: 'Productivity' }
    ],
    projects: [
      { title: 'Autonomous Telegram Lead Bot', complexity: 'High', steps: ['Create Telegram webhooks', 'Construct n8n decision routing node', 'Implement Firestore lead saving'] }
    ],
    exercises: [
      { question: 'Describe the main advantage of n8n over Zapier.', solutionPattern: 'Self-hosting capability, unlimited steps, visual node canvas, and native AI memory agents.' }
    ]
  }
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'p1',
    studentName: 'Aarav Patel',
    studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    title: 'Steampunk Cyber-Brain Portal',
    description: 'Generated using Leonardo AI with custom cinematic prompts, mimicking Apple VisionOS with soft orange glowing circuit traces.',
    category: 'AI Art',
    mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    mediaType: 'image',
    ratings: 4.9,
    commentsCount: 15,
    certificateId: 'CORTEXX-8931-ART',
    likes: 84
  },
  {
    id: 'p2',
    studentName: 'Priya Shah',
    studentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    title: 'LinkedIn Lead Generator Workflow',
    description: 'Built a self-healing automation loop in n8n that scrapes leads, uses Gemini to analyze their business, and drafts high-converting cold pitches.',
    category: 'AI Automation',
    mediaUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    mediaType: 'image',
    ratings: 5.0,
    commentsCount: 28,
    certificateId: 'CORTEXX-7241-N8N',
    likes: 128
  }
];

export const LIVE_CLASSES: LiveClass[] = [
  {
    id: 'live-1',
    title: 'Masterclass: Deploying Autonomous Agents on n8n',
    instructor: 'Aman Patel, CTO',
    startTime: 'Today, 08:30 PM',
    duration: '1.5 Hours',
    platform: 'Google Meet',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    attendeesCount: 184,
    isActive: true
  },
  {
    id: 'live-2',
    title: 'Webinar: The Future of Generative Art in 2026',
    instructor: 'Karan Shah, AI Lead',
    startTime: 'Tomorrow, 07:00 PM',
    duration: '2 Hours',
    platform: 'Zoom',
    meetingLink: 'https://zoom.us/j/123456789',
    attendeesCount: 320,
    isActive: false
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'Cortexx Hackathon 2026',
    type: 'Hackathon',
    date: 'July 15 - July 17, 2026',
    price: 'Free',
    registered: false,
    countdownDays: 14,
    description: 'Compete with AI Engineers across India to build fully autonomous business agents. ₹1,00,000 cash prize pool.'
  },
  {
    id: 'e2',
    title: 'AI Summer Camp (Ages 12-18)',
    type: 'Summer Camp',
    date: 'July 25 - August 5, 2026',
    price: '₹1,500',
    registered: true,
    countdownDays: 24,
    description: '10 days of intensive hands-on creative work introducing youth to Leonardo AI, Ideogram, ElevenLabs, Grok & AI prompt mastery.'
  }
];

export const LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'Darshan Mehta', xp: 4890, streak: 31, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', badge: '🤖 God Mode' },
  { rank: 2, name: 'Anjali Desai', xp: 4120, streak: 24, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80', badge: '✨ Super prompt' },
  { rank: 3, name: 'Keval Mistry', xp: 1450, streak: 5, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', badge: '🪄 Prompt Apprentice' },
  { rank: 4, name: 'Riya Patel', xp: 1390, streak: 12, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80', badge: '⚡ Creator' }
];

export const DAILY_CHALLENGE = {
  title: 'Negative Prompting Mastery',
  description: 'Write an image prompt representing a cyberpunk city, but strip away any neon colors or blue hues using negative weights.',
  xpReward: 50,
  coinsReward: 10
};

export const AI_TIPS = [
  'To prevent hallucination in Gemini, provide examples of correct outputs in your system prompt (Few-Shot prompting).',
  'When generating 3D assets in Leonardo AI, add terms like "isometric 3D render", "high octane render", "matte clay" for crisp geometry.',
  'Self-hosted n8n is extremely powerful. Secure your instance by setting custom basic auth environment variables.'
];
