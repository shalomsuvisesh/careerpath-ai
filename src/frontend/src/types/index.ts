export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AssessmentAnswers {
  interests: string[];
  skills: string[];
  experienceLevel: "beginner" | "intermediate" | "advanced";
  workStyle: "remote" | "hybrid" | "onsite";
  salaryExpectation: "40k-60k" | "60k-90k" | "90k-120k" | "120k+";
  learningStyle: "visual" | "hands-on" | "reading" | "collaborative";
  timeline: "3months" | "6months" | "12months" | "24months";
}

export interface CareerMatch {
  id: string;
  title: string;
  category: string;
  fitScore: number;
  salaryMin: number;
  salaryMax: number;
  description: string;
  skills: string[];
  learningTime: string;
}

export interface LearningModule {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  topics: string[];
  resources: string[];
}

export interface LearningPhase {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  modules: LearningModule[];
}

export interface InterviewQuestion {
  id: string;
  category: "Behavioral" | "Technical" | "Situational";
  question: string;
  hint: string;
  bookmarked: boolean;
}

export interface InterviewSession {
  questionId: string;
  answer: string;
  timeSpent: number;
}

export interface AppState {
  currentUser: User | null;
  isAuthenticated: boolean;
  assessmentAnswers: AssessmentAnswers | null;
  assessmentComplete: boolean;
  careerMatches: CareerMatch[];
  selectedCareer: CareerMatch | null;
  learningPhases: LearningPhase[];
  bookmarkedCareers: string[];
  bookmarkedQuestions: string[];
  interviewSessions: InterviewSession[];
}
