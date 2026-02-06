import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  User,
  AuthState,
  StudentProfile,
  CareerRecommendation,
  AssessmentState,
} from '@/types';

// Auth Store
interface AuthStore extends AuthState {
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        }),

      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        }),

      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'auth-storage',
    }
  )
);

// Assessment Store
interface AssessmentStore extends AssessmentState {
  setBigFiveAnswer: (questionId: number, answer: number) => void;
  setRIASECAnswer: (questionId: number, answer: number) => void;
  setCurrentQuestion: (question: number) => void;
  setBigFiveCompleted: () => void;
  setRIASECCompleted: () => void;
  resetBigFive: () => void;
  resetRIASEC: () => void;
  bigFiveCompleted: boolean;
  riasecCompleted: boolean;
}

export const useAssessmentStore = create<AssessmentStore>()(
  persist(
    (set) => ({
      bigFiveAnswers: {},
      riasecAnswers: {},
      currentQuestion: 0,
      isCompleted: false,
      savedProgress: false,
      bigFiveCompleted: false,
      riasecCompleted: false,

      setBigFiveAnswer: (questionId, answer) =>
        set((state) => ({
          bigFiveAnswers: { ...state.bigFiveAnswers, [questionId]: answer },
          savedProgress: true,
        })),

      setRIASECAnswer: (questionId, answer) =>
        set((state) => ({
          riasecAnswers: { ...state.riasecAnswers, [questionId]: answer },
          savedProgress: true,
        })),

      setCurrentQuestion: (question) =>
        set({
          currentQuestion: question,
        }),

      setBigFiveCompleted: () =>
        set({
          bigFiveCompleted: true,
          isCompleted: true,
        }),

      setRIASECCompleted: () =>
        set({
          riasecCompleted: true,
          isCompleted: true,
        }),

      resetBigFive: () =>
        set({
          bigFiveAnswers: {},
          bigFiveCompleted: false,
          currentQuestion: 0,
        }),

      resetRIASEC: () =>
        set({
          riasecAnswers: {},
          riasecCompleted: false,
          currentQuestion: 0,
        }),
    }),
    {
      name: 'assessment-storage',
    }
  )
);

// Profile Store
interface ProfileStore {
  profile: StudentProfile | null;
  kcseSubjects: Record<string, string>;
  kcseYear: number;
  clusterPoints: Record<string, number> | null;
  setProfile: (profile: StudentProfile) => void;
  updateKCSESubject: (subject: string, grade: string) => void;
  setKCSEYear: (year: number) => void;
  setClusterPoints: (points: Record<string, number>) => void;
  resetProfile: () => void;
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: null,
      kcseSubjects: {},
      kcseYear: new Date().getFullYear(),
      clusterPoints: null,

      setProfile: (profile) =>
        set({
          profile,
        }),

      updateKCSESubject: (subject, grade) =>
        set((state) => ({
          kcseSubjects: { ...state.kcseSubjects, [subject]: grade },
        })),

      setKCSEYear: (year) =>
        set({
          kcseYear: year,
        }),

      setClusterPoints: (points) =>
        set({
          clusterPoints: points,
        }),

      resetProfile: () =>
        set({
          profile: null,
          kcseSubjects: {},
          kcseYear: new Date().getFullYear(),
          clusterPoints: null,
        }),
    }),
    {
      name: 'profile-storage',
    }
  )
);

// Recommendations Store
interface RecommendationsStore {
  recommendations: CareerRecommendation[];
  savedCareers: string[];
  currentRecommendation: CareerRecommendation | null;
  isGenerating: boolean;
  setRecommendations: (recommendations: CareerRecommendation[]) => void;
  addRecommendation: (recommendation: CareerRecommendation) => void;
  saveCareer: (careerId: string) => void;
  unsaveCareer: (careerId: string) => void;
  setCurrentRecommendation: (recommendation: CareerRecommendation | null) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  rateRecommendation: (careerId: string, rating: number) => void;
}

export const useRecommendationsStore = create<RecommendationsStore>()(
  persist(
    (set) => ({
      recommendations: [],
      savedCareers: [],
      currentRecommendation: null,
      isGenerating: false,

      setRecommendations: (recommendations) =>
        set({
          recommendations,
        }),

      addRecommendation: (recommendation) =>
        set((state) => ({
          recommendations: [...state.recommendations, recommendation],
        })),

      saveCareer: (careerId) =>
        set((state) => ({
          savedCareers: [...state.savedCareers, careerId],
          recommendations: state.recommendations.map((r) =>
            r.career.id === careerId ? { ...r, isSaved: true } : r
          ),
        })),

      unsaveCareer: (careerId) =>
        set((state) => ({
          savedCareers: state.savedCareers.filter((id) => id !== careerId),
          recommendations: state.recommendations.map((r) =>
            r.career.id === careerId ? { ...r, isSaved: false } : r
          ),
        })),

      setCurrentRecommendation: (recommendation) =>
        set({
          currentRecommendation: recommendation,
        }),

      setIsGenerating: (isGenerating) =>
        set({
          isGenerating,
        }),

      rateRecommendation: (careerId, rating) =>
        set((state) => ({
          recommendations: state.recommendations.map((r) =>
            r.career.id === careerId ? { ...r, userRating: rating } : r
          ),
        })),
    }),
    {
      name: 'recommendations-storage',
    }
  )
);

// UI Store
interface UIStore {
  isSidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Array<{ id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string }>;
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Omit<{ id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string }, 'id'>) => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isSidebarOpen: false,
      theme: 'light',
      notifications: [],

      toggleSidebar: () =>
        set((state) => ({
          isSidebarOpen: !state.isSidebarOpen,
        })),

      setTheme: (theme) =>
        set({
          theme,
        }),

      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            ...state.notifications,
            { ...notification, id: Math.random().toString(36).substr(2, 9) },
          ],
        })),

      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
    }),
    {
      name: 'ui-storage',
    }
  )
);


