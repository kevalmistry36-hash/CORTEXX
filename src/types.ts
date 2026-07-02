export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  summary?: string;
  transcript?: string;
  quiz?: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }[];
  flashcards?: {
    front: string;
    back: string;
  }[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  rating: number;
  studentsCount: number;
  duration: string;
  lessonsCount: number;
  xpValue: number;
  image: string;
  description: string;
  lessons: Lesson[];
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  rating: number;
  tutorialUrl: string;
  promptTemplates: {
    title: string;
    prompt: string;
    useCase: string;
  }[];
  projects: {
    title: string;
    complexity: string;
    steps: string[];
  }[];
  exercises: {
    question: string;
    solutionPattern: string;
  }[];
}

export interface StudentProject {
  id: string;
  studentName: string;
  studentAvatar: string;
  title: string;
  description: string;
  category: string;
  mediaUrl: string;
  mediaType: 'image' | 'video' | 'link';
  ratings: number;
  commentsCount: number;
  certificateId?: string;
  likes: number;
  hasLiked?: boolean;
}

export interface LiveClass {
  id: string;
  title: string;
  instructor: string;
  startTime: string;
  duration: string;
  platform: 'Google Meet' | 'Zoom';
  meetingLink: string;
  attendeesCount: number;
  isActive: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  type: 'Workshop' | 'Masterclass' | 'Summer Camp' | 'Hackathon' | 'Bootcamp';
  date: string;
  price: string;
  registered: boolean;
  countdownDays: number;
  description: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  streak: number;
  avatar: string;
  badge: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  coins: number;
  learningHours: number;
  completedCoursesCount: number;
  rank: number;
  skills: string[];
  badges: {
    id: string;
    name: string;
    icon: string;
    description: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  audioUrl?: string;
  isGenerating?: boolean;
}
