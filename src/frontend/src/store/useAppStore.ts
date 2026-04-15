import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CAREER_PATHS,
  INTERVIEW_QUESTIONS,
  LEARNING_PHASES,
} from "../data/mockData";
import type {
  AssessmentAnswers,
  CareerMatch,
  InterviewSession,
  LearningPhase,
  User,
} from "../types";

interface AppActions {
  login: (email: string, password: string) => boolean;
  signup: (email: string, name: string, password: string) => boolean;
  logout: () => void;
  saveAssessment: (answers: AssessmentAnswers) => void;
  computeCareerMatches: (answers: AssessmentAnswers) => void;
  updateModuleProgress: (
    phaseId: string,
    moduleId: string,
    completed: boolean,
  ) => void;
  bookmarkCareer: (id: string) => void;
  unbookmarkCareer: (id: string) => void;
  bookmarkQuestion: (id: string) => void;
  unbookmarkQuestion: (id: string) => void;
  saveInterviewSession: (session: InterviewSession) => void;
  resetProgress: () => void;
  setSelectedCareer: (career: CareerMatch | null) => void;
}

interface StoreState {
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

const scoreCareer = (
  career: CareerMatch,
  answers: AssessmentAnswers,
): number => {
  let score = career.fitScore;

  // Weight by experience level
  if (
    answers.experienceLevel === "beginner" &&
    career.learningTime.includes("6–12")
  )
    score += 5;
  if (answers.experienceLevel === "advanced" && career.fitScore > 80)
    score += 8;

  // Weight by salary expectation
  const midSalary = (career.salaryMin + career.salaryMax) / 2;
  if (answers.salaryExpectation === "120k+" && midSalary > 130000) score += 10;
  if (answers.salaryExpectation === "90k-120k" && midSalary > 100000)
    score += 6;
  if (answers.salaryExpectation === "60k-90k" && midSalary < 110000) score += 4;

  // Weight by interests
  const interestMap: Record<string, string[]> = {
    "AI/ML Engineer": ["ai", "data", "research"],
    "Data Scientist": ["data", "analytics", "research"],
    "Software Engineer": ["coding", "building", "web"],
    "UX Designer": ["design", "creativity", "ux"],
    "Product Manager": ["strategy", "leadership", "product"],
    "DevOps Engineer": ["automation", "infrastructure", "coding"],
    "Cybersecurity Analyst": ["security", "networks", "analysis"],
    "Cloud Architect": ["infrastructure", "cloud", "architecture"],
  };

  const careerInterests = interestMap[career.title] ?? [];
  const matchedInterests = answers.interests.filter((i) =>
    careerInterests.some(
      (ci) => ci.includes(i.toLowerCase()) || i.toLowerCase().includes(ci),
    ),
  );
  score += matchedInterests.length * 3;

  return Math.min(99, Math.max(10, score));
};

const initialState: StoreState = {
  currentUser: null,
  isAuthenticated: false,
  assessmentAnswers: null,
  assessmentComplete: false,
  careerMatches: [],
  selectedCareer: null,
  learningPhases: LEARNING_PHASES.map((phase) => ({
    ...phase,
    modules: phase.modules.map((m) => ({ ...m })),
  })),
  bookmarkedCareers: [],
  bookmarkedQuestions: [],
  interviewSessions: [],
};

export const useAppStore = create<StoreState & AppActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      login: (email, _password) => {
        const storedUsers = JSON.parse(
          localStorage.getItem("careerpath_users") || "[]",
        ) as Array<{
          email: string;
          name: string;
        }>;
        const found = storedUsers.find((u) => u.email === email);
        if (!found) return false;

        const user: User = {
          id: btoa(email),
          name: found.name,
          email: found.email,
          createdAt: new Date().toISOString(),
        };
        set({ currentUser: user, isAuthenticated: true });
        return true;
      },

      signup: (email, name, _password) => {
        const storedUsers = JSON.parse(
          localStorage.getItem("careerpath_users") || "[]",
        ) as Array<{
          email: string;
          name: string;
        }>;
        if (storedUsers.find((u) => u.email === email)) return false;
        storedUsers.push({ email, name });
        localStorage.setItem("careerpath_users", JSON.stringify(storedUsers));

        const user: User = {
          id: btoa(email),
          name,
          email,
          createdAt: new Date().toISOString(),
        };
        set({ currentUser: user, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false });
      },

      saveAssessment: (answers) => {
        set({ assessmentAnswers: answers });
        get().computeCareerMatches(answers);
      },

      computeCareerMatches: (answers) => {
        const scored = CAREER_PATHS.map((career) => ({
          ...career,
          fitScore: scoreCareer(career, answers),
        })).sort((a, b) => b.fitScore - a.fitScore);
        set({ careerMatches: scored, assessmentComplete: true });
      },

      updateModuleProgress: (phaseId, moduleId, completed) => {
        set((state) => ({
          learningPhases: state.learningPhases.map((phase) =>
            phase.id === phaseId
              ? {
                  ...phase,
                  modules: phase.modules.map((mod) =>
                    mod.id === moduleId ? { ...mod, completed } : mod,
                  ),
                }
              : phase,
          ),
        }));
      },

      bookmarkCareer: (id) => {
        set((state) => ({
          bookmarkedCareers: state.bookmarkedCareers.includes(id)
            ? state.bookmarkedCareers
            : [...state.bookmarkedCareers, id],
        }));
      },

      unbookmarkCareer: (id) => {
        set((state) => ({
          bookmarkedCareers: state.bookmarkedCareers.filter((c) => c !== id),
        }));
      },

      bookmarkQuestion: (id) => {
        set((state) => ({
          bookmarkedQuestions: state.bookmarkedQuestions.includes(id)
            ? state.bookmarkedQuestions
            : [...state.bookmarkedQuestions, id],
        }));
      },

      unbookmarkQuestion: (id) => {
        set((state) => ({
          bookmarkedQuestions: state.bookmarkedQuestions.filter(
            (q) => q !== id,
          ),
        }));
      },

      saveInterviewSession: (session) => {
        set((state) => ({
          interviewSessions: [
            ...state.interviewSessions.filter(
              (s) => s.questionId !== session.questionId,
            ),
            session,
          ],
        }));
      },

      resetProgress: () => {
        set({
          assessmentAnswers: null,
          assessmentComplete: false,
          careerMatches: [],
          selectedCareer: null,
          learningPhases: LEARNING_PHASES.map((phase) => ({
            ...phase,
            modules: phase.modules.map((m) => ({ ...m, completed: false })),
          })),
          bookmarkedCareers: [],
          bookmarkedQuestions: [],
          interviewSessions: [],
        });
      },

      setSelectedCareer: (career) => {
        set({ selectedCareer: career });
      },
    }),
    {
      name: "careerpath-store",
    },
  ),
);

// Hydrate bookmarked question state from questions data
export const useInterviewQuestionsWithBookmarks = () => {
  const bookmarkedQuestions = useAppStore((s) => s.bookmarkedQuestions);
  return INTERVIEW_QUESTIONS.map((q) => ({
    ...q,
    bookmarked: bookmarkedQuestions.includes(q.id),
  }));
};
