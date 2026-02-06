// Career Guidance System - TypeScript Types

// User & Authentication
export interface User {
  id: string;
  email?: string;
  phone: string;
  firstName: string;
  lastName: string;
  county: string;
  highSchoolType: 'NATIONAL' | 'EXTRA_COUNTY' | 'COUNTY' | 'SUB_COUNTY';
  isActive: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Student Profile
export interface StudentProfile {
  id: string;
  userId: string;
  kcseYear: number;
  subjects: KCSESubjects;
  clusterPoints?: Record<string, number>;
}

export interface KCSESubjects {
  mathematics: Grade;
  english: Grade;
  kiswahili: Grade;
  biology?: Grade;
  physics?: Grade;
  chemistry?: Grade;
  geography?: Grade;
  history?: Grade;
  cre?: Grade;
  agriculture?: Grade;
  business?: Grade;
  computer?: Grade;
  [key: string]: Grade | undefined;
}

export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'D-' | 'E';

// Psychometric Assessments
export interface BigFiveResult {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface RIASECResult {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
}

export interface PsychometricResult {
  id: string;
  userId: string;
  assessmentType: 'BIG_FIVE' | 'RIASEC';
  results: BigFiveResult | RIASECResult;
  completedAt: string;
}

export interface AssessmentQuestion {
  id: number;
  text: string;
  category: keyof BigFiveResult | keyof RIASECResult;
  reversed?: boolean;
}

// Career Data
export interface Career {
  id: string;
  title: string;
  description: string;
  riasecProfile: RIASECResult;
  requiredTraits: Partial<BigFiveResult>;
  marketDemand: 'HIGH' | 'MEDIUM' | 'LOW';
  avgSalaryMin: number;
  avgSalaryMax: number;
  growthProjection: string;
  skillsRequired: string[];
  courses: string[];
  sector: string;
  educationRequired: string;
  durationYears?: number;
}

export interface Course {
  id: string;
  kuccpsCode: string;
  title: string;
  universityId: string;
  universityName: string;
  clusterNumber: number;
  clusterSubjects: string[];
  minClusterPoints: number;
  capacity: number;
  durationYears: number;
  tuitionFees: number;
  careerOutcomes: string[];
}

export interface University {
  id: string;
  name: string;
  location: string;
  type: 'PUBLIC' | 'PRIVATE';
}

// AI Recommendations
export interface CareerRecommendation {
  id: string;
  userId: string;
  career: Career;
  matchScore: number;
  confidence: 'high' | 'medium' | 'low';
  reasoning: string;
  traitAlignment: Record<string, 'high_match' | 'medium_match' | 'low_match'>;
  marketOutlook: MarketOutlook;
  pathway: CareerPathway;
  risks: string[];
  similarCareers: string[];
  clusterEligible: boolean;
  isSaved: boolean;
  userRating?: number;
  createdAt: string;
}

export interface MarketOutlook {
  demandLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  growthProjection: string;
  avgEntrySalaryKes: number;
}

export interface CareerPathway {
  recommendedCourse: string;
  alternativeCourses: string[];
  keySkillsToDevelop: string[];
  estimatedYearsToProficiency: number;
}

// Decision Tree for Explainable AI
export interface DecisionNode {
  id: string;
  type: 'check' | 'result' | 'alternative';
  label: string;
  status: 'pass' | 'fail' | 'partial' | 'neutral';
  score?: number;
  children?: DecisionNode[];
  explanation?: string;
}

// Assessment State
export interface AssessmentState {
  bigFiveAnswers: Record<number, number>;
  riasecAnswers: Record<number, number>;
  currentQuestion: number;
  isCompleted: boolean;
  savedProgress: boolean;
}

// UI State
export interface UIState {
  isSidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
}

// Admin Types
export interface AdminAnalytics {
  totalStudents: number;
  assessmentCompletionRate: number;
  topRecommendedCareers: { career: string; count: number }[];
  geographicDistribution: Record<string, number>;
  satisfactionRatings: number[];
}

export interface CareerFormData {
  title: string;
  description: string;
  riasecProfile: RIASECResult;
  requiredTraits: Partial<BigFiveResult>;
  marketDemand: 'HIGH' | 'MEDIUM' | 'LOW';
  avgSalaryMin: number;
  avgSalaryMax: number;
  growthProjection: string;
  skillsRequired: string[];
  sector: string;
  educationRequired: string;
}

// KUCCPS Types
export interface ClusterDefinition {
  number: number;
  name: string;
  subjects: string[];
  alternativeSubjects?: string[][];
}

export interface GradePoint {
  grade: Grade;
  points: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

// Offline Storage Types
export interface OfflineAssessment {
  id?: number;
  userId: string;
  type: 'BIG_FIVE' | 'RIASEC';
  answers: Record<number, number>;
  timestamp: string;
  synced: boolean;
}

export interface OfflineRecommendation {
  id?: number;
  userId: string;
  data: CareerRecommendation;
  timestamp: string;
  synced: boolean;
}
