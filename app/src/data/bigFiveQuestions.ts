import type { AssessmentQuestion } from '@/types';

// Big Five Inventory (BFI-44) Questions
// 44 items, 5-point Likert scale
// 8 items per trait, 4 reversed per trait

export const bigFiveQuestions: AssessmentQuestion[] = [
  // OPENNESS (O) - 8 items
  {
    id: 1,
    text: "I am someone who is original, comes up with new ideas",
    category: "openness",
    reversed: false,
  },
  {
    id: 2,
    text: "I am someone who values artistic, aesthetic experiences",
    category: "openness",
    reversed: false,
  },
  {
    id: 3,
    text: "I am someone who has an active imagination",
    category: "openness",
    reversed: false,
  },
  {
    id: 4,
    text: "I am someone who is ingenious, a deep thinker",
    category: "openness",
    reversed: false,
  },
  {
    id: 5,
    text: "I am someone who prefers work that is routine",
    category: "openness",
    reversed: true,
  },
  {
    id: 6,
    text: "I am someone who has few artistic interests",
    category: "openness",
    reversed: true,
  },
  {
    id: 7,
    text: "I am someone who likes to reflect, play with ideas",
    category: "openness",
    reversed: false,
  },
  {
    id: 8,
    text: "I am someone who is sophisticated in art, music, or literature",
    category: "openness",
    reversed: false,
  },

  // CONSCIENTIOUSNESS (C) - 8 items
  {
    id: 9,
    text: "I am someone who does a thorough job",
    category: "conscientiousness",
    reversed: false,
  },
  {
    id: 10,
    text: "I am someone who can be somewhat careless",
    category: "conscientiousness",
    reversed: true,
  },
  {
    id: 11,
    text: "I am someone who is a reliable worker",
    category: "conscientiousness",
    reversed: false,
  },
  {
    id: 12,
    text: "I am someone who tends to be disorganized",
    category: "conscientiousness",
    reversed: true,
  },
  {
    id: 13,
    text: "I am someone who tends to be lazy",
    category: "conscientiousness",
    reversed: true,
  },
  {
    id: 14,
    text: "I am someone who does things efficiently",
    category: "conscientiousness",
    reversed: false,
  },
  {
    id: 15,
    text: "I am someone who makes plans and follows through with them",
    category: "conscientiousness",
    reversed: false,
  },
  {
    id: 16,
    text: "I am someone who is easily distracted",
    category: "conscientiousness",
    reversed: true,
  },

  // EXTRAVERSION (E) - 8 items
  {
    id: 17,
    text: "I am someone who is talkative",
    category: "extraversion",
    reversed: false,
  },
  {
    id: 18,
    text: "I am someone who is reserved",
    category: "extraversion",
    reversed: true,
  },
  {
    id: 19,
    text: "I am someone who is full of energy",
    category: "extraversion",
    reversed: false,
  },
  {
    id: 20,
    text: "I am someone who generates a lot of enthusiasm",
    category: "extraversion",
    reversed: false,
  },
  {
    id: 21,
    text: "I am someone who tends to be quiet",
    category: "extraversion",
    reversed: true,
  },
  {
    id: 22,
    text: "I am someone who has an assertive personality",
    category: "extraversion",
    reversed: false,
  },
  {
    id: 23,
    text: "I am someone who is sometimes shy, inhibited",
    category: "extraversion",
    reversed: true,
  },
  {
    id: 24,
    text: "I am someone who is outgoing, sociable",
    category: "extraversion",
    reversed: false,
  },

  // AGREEABLENESS (A) - 8 items
  {
    id: 25,
    text: "I am someone who is helpful and unselfish with others",
    category: "agreeableness",
    reversed: false,
  },
  {
    id: 26,
    text: "I am someone who starts quarrels with others",
    category: "agreeableness",
    reversed: true,
  },
  {
    id: 27,
    text: "I am someone who has a forgiving nature",
    category: "agreeableness",
    reversed: false,
  },
  {
    id: 28,
    text: "I am someone who is generally trusting",
    category: "agreeableness",
    reversed: false,
  },
  {
    id: 29,
    text: "I am someone who can be cold and aloof",
    category: "agreeableness",
    reversed: true,
  },
  {
    id: 30,
    text: "I am someone who is considerate and kind to almost everyone",
    category: "agreeableness",
    reversed: false,
  },
  {
    id: 31,
    text: "I am someone who is sometimes rude to others",
    category: "agreeableness",
    reversed: true,
  },
  {
    id: 32,
    text: "I am someone who likes to cooperate with others",
    category: "agreeableness",
    reversed: false,
  },

  // NEUROTICISM (N) - 8 items (reversed scoring = emotional stability)
  {
    id: 33,
    text: "I am someone who is relaxed, handles stress well",
    category: "neuroticism",
    reversed: true,
  },
  {
    id: 34,
    text: "I am someone who gets nervous easily",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 35,
    text: "I am someone who worries a lot",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 36,
    text: "I am someone who is emotionally stable, not easily upset",
    category: "neuroticism",
    reversed: true,
  },
  {
    id: 37,
    text: "I am someone who can be tense",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 38,
    text: "I am someone who is depressed, blue",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 39,
    text: "I am someone who remains calm in tense situations",
    category: "neuroticism",
    reversed: true,
  },
  {
    id: 40,
    text: "I am someone who can be moody",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 41,
    text: "I am someone who is easily threatened",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 42,
    text: "I am someone who often feels sad",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 43,
    text: "I am someone who is easily disturbed",
    category: "neuroticism",
    reversed: false,
  },
  {
    id: 44,
    text: "I am someone who seldom feels blue",
    category: "neuroticism",
    reversed: true,
  },
];

export const likertScale = [
  { value: 1, label: "Disagree Strongly" },
  { value: 2, label: "Disagree a Little" },
  { value: 3, label: "Neither Agree nor Disagree" },
  { value: 4, label: "Agree a Little" },
  { value: 5, label: "Agree Strongly" },
];

// Calculate Big Five scores from answers
export function calculateBigFiveScores(answers: Record<number, number>): {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
} {
  const scores = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0,
  };

  const counts = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0,
  };

  bigFiveQuestions.forEach((question) => {
    const answer = answers[question.id];
    if (answer !== undefined) {
      const category = question.category as keyof typeof scores;
      // Reverse score if needed
      const score = question.reversed ? 6 - answer : answer;
      scores[category] += score;
      counts[category]++;
    }
  });

  // Normalize to 0-100 scale
  return {
    openness: Math.round((scores.openness / (counts.openness * 5)) * 100),
    conscientiousness: Math.round((scores.conscientiousness / (counts.conscientiousness * 5)) * 100),
    extraversion: Math.round((scores.extraversion / (counts.extraversion * 5)) * 100),
    agreeableness: Math.round((scores.agreeableness / (counts.agreeableness * 5)) * 100),
    neuroticism: Math.round((scores.neuroticism / (counts.neuroticism * 5)) * 100),
  };
}
