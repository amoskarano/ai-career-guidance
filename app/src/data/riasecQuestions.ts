import type { AssessmentQuestion } from '@/types';

// Holland's RIASEC Interest Inventory (48 items)
// 8 items per type (Realistic, Investigative, Artistic, Social, Enterprising, Conventional)
// Activities-based questions

export const riasecQuestions: AssessmentQuestion[] = [
  // REALISTIC (R) - 8 items
  {
    id: 1,
    text: "Would you enjoy building kitchen cabinets?",
    category: "realistic",
  },
  {
    id: 2,
    text: "Would you enjoy fixing electrical wiring in a home?",
    category: "realistic",
  },
  {
    id: 3,
    text: "Would you enjoy operating heavy machinery like bulldozers or cranes?",
    category: "realistic",
  },
  {
    id: 4,
    text: "Would you enjoy assembling electronic equipment?",
    category: "realistic",
  },
  {
    id: 5,
    text: "Would you enjoy growing crops on a farm?",
    category: "realistic",
  },
  {
    id: 6,
    text: "Would you enjoy repairing cars or trucks?",
    category: "realistic",
  },
  {
    id: 7,
    text: "Would you enjoy building structures with wood or metal?",
    category: "realistic",
  },
  {
    id: 8,
    text: "Would you enjoy working outdoors in various weather conditions?",
    category: "realistic",
  },

  // INVESTIGATIVE (I) - 8 items
  {
    id: 9,
    text: "Would you enjoy studying ways to reduce water pollution?",
    category: "investigative",
  },
  {
    id: 10,
    text: "Would you enjoy conducting research on new medicines?",
    category: "investigative",
  },
  {
    id: 11,
    text: "Would you enjoy analyzing data using statistical software?",
    category: "investigative",
  },
  {
    id: 12,
    text: "Would you enjoy solving complex mathematical problems?",
    category: "investigative",
  },
  {
    id: 13,
    text: "Would you enjoy studying the movement of planets?",
    category: "investigative",
  },
  {
    id: 14,
    text: "Would you enjoy investigating crimes as a detective?",
    category: "investigative",
  },
  {
    id: 15,
    text: "Would you enjoy conducting scientific experiments in a lab?",
    category: "investigative",
  },
  {
    id: 16,
    text: "Would you enjoy researching historical events and documents?",
    category: "investigative",
  },

  // ARTISTIC (A) - 8 items
  {
    id: 17,
    text: "Would you enjoy writing a song?",
    category: "artistic",
  },
  {
    id: 18,
    text: "Would you enjoy painting original artwork?",
    category: "artistic",
  },
  {
    id: 19,
    text: "Would you enjoy acting in a theatrical production?",
    category: "artistic",
  },
  {
    id: 20,
    text: "Would you enjoy designing fashion or clothing?",
    category: "artistic",
  },
  {
    id: 21,
    text: "Would you enjoy directing a movie or film production?",
    category: "artistic",
  },
  {
    id: 22,
    text: "Would you enjoy playing a musical instrument professionally?",
    category: "artistic",
  },
  {
    id: 23,
    text: "Would you enjoy writing novels or poetry?",
    category: "artistic",
  },
  {
    id: 24,
    text: "Would you enjoy creating animations or digital art?",
    category: "artistic",
  },

  // SOCIAL (S) - 8 items
  {
    id: 25,
    text: "Would you enjoy teaching children how to play sports?",
    category: "social",
  },
  {
    id: 26,
    text: "Would you enjoy counseling people with personal problems?",
    category: "social",
  },
  {
    id: 27,
    text: "Would you enjoy nursing patients back to health in a hospital?",
    category: "social",
  },
  {
    id: 28,
    text: "Would you enjoy helping elderly people with daily tasks?",
    category: "social",
  },
  {
    id: 29,
    text: "Would you enjoy teaching a class of students?",
    category: "social",
  },
  {
    id: 30,
    text: "Would you enjoy coaching a sports team?",
    category: "social",
  },
  {
    id: 31,
    text: "Would you enjoy providing therapy to people with mental health issues?",
    category: "social",
  },
  {
    id: 32,
    text: "Would you enjoy organizing community service programs?",
    category: "social",
  },

  // ENTERPRISING (E) - 8 items
  {
    id: 33,
    text: "Would you enjoy managing a retail store?",
    category: "enterprising",
  },
  {
    id: 34,
    text: "Would you enjoy starting and running your own business?",
    category: "enterprising",
  },
  {
    id: 35,
    text: "Would you enjoy negotiating business deals?",
    category: "enterprising",
  },
  {
    id: 36,
    text: "Would you enjoy leading a team of employees?",
    category: "enterprising",
  },
  {
    id: 37,
    text: "Would you enjoy selling products or services to customers?",
    category: "enterprising",
  },
  {
    id: 38,
    text: "Would you enjoy running for political office?",
    category: "enterprising",
  },
  {
    id: 39,
    text: "Would you enjoy managing investments and financial portfolios?",
    category: "enterprising",
  },
  {
    id: 40,
    text: "Would you enjoy persuading others to support your ideas?",
    category: "enterprising",
  },

  // CONVENTIONAL (C) - 8 items
  {
    id: 41,
    text: "Would you enjoy developing a spreadsheet using computer software?",
    category: "conventional",
  },
  {
    id: 42,
    text: "Would you enjoy organizing and filing important documents?",
    category: "conventional",
  },
  {
    id: 43,
    text: "Would you enjoy keeping detailed financial records for a business?",
    category: "conventional",
  },
  {
    id: 44,
    text: "Would you enjoy processing payroll and employee benefits?",
    category: "conventional",
  },
  {
    id: 45,
    text: "Would you enjoy organizing inventory in a warehouse?",
    category: "conventional",
  },
  {
    id: 46,
    text: "Would you enjoy typing letters and reports accurately?",
    category: "conventional",
  },
  {
    id: 47,
    text: "Would you enjoy following detailed procedures and regulations?",
    category: "conventional",
  },
  {
    id: 48,
    text: "Would you enjoy managing databases and information systems?",
    category: "conventional",
  },
];

export const riasecScale = [
  { value: 1, label: "Dislike Very Much" },
  { value: 2, label: "Dislike Somewhat" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Like Somewhat" },
  { value: 5, label: "Like Very Much" },
];

// Calculate RIASEC scores from answers
export function calculateRIASECScores(answers: Record<number, number>): {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
} {
  const scores = {
    realistic: 0,
    investigative: 0,
    artistic: 0,
    social: 0,
    enterprising: 0,
    conventional: 0,
  };

  const counts = {
    realistic: 0,
    investigative: 0,
    artistic: 0,
    social: 0,
    enterprising: 0,
    conventional: 0,
  };

  riasecQuestions.forEach((question) => {
    const answer = answers[question.id];
    if (answer !== undefined) {
      const category = question.category as keyof typeof scores;
      scores[category] += answer;
      counts[category]++;
    }
  });

  // Normalize to 0-100 scale
  return {
    realistic: Math.round((scores.realistic / (counts.realistic * 5)) * 100),
    investigative: Math.round((scores.investigative / (counts.investigative * 5)) * 100),
    artistic: Math.round((scores.artistic / (counts.artistic * 5)) * 100),
    social: Math.round((scores.social / (counts.social * 5)) * 100),
    enterprising: Math.round((scores.enterprising / (counts.enterprising * 5)) * 100),
    conventional: Math.round((scores.conventional / (counts.conventional * 5)) * 100),
  };
}

// Get Holland Code (top 3 RIASEC types)
export function getHollandCode(scores: {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
}): string {
  const sorted = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type]) => type.charAt(0).toUpperCase())
    .join('');
  return sorted;
}

// RIASEC type descriptions
export const riasecDescriptions: Record<string, { title: string; description: string; careers: string[] }> = {
  realistic: {
    title: "Realistic (R)",
    description: "People who like to work with their hands, tools, and machines. They enjoy building, repairing, and working outdoors.",
    careers: ["Engineer", "Mechanic", "Farmer", "Electrician", "Carpenter", "Pilot", "Surveyor"],
  },
  investigative: {
    title: "Investigative (I)",
    description: "People who enjoy research, analysis, and solving complex problems. They like working with ideas and data.",
    careers: ["Scientist", "Doctor", "Software Developer", "Data Analyst", "Researcher", "Pharmacist"],
  },
  artistic: {
    title: "Artistic (A)",
    description: "People who are creative, expressive, and enjoy working with art, music, and design.",
    careers: ["Graphic Designer", "Writer", "Musician", "Actor", "Architect", "Photographer", "Fashion Designer"],
  },
  social: {
    title: "Social (S)",
    description: "People who enjoy helping, teaching, and working with others. They are caring and good communicators.",
    careers: ["Teacher", "Nurse", "Counselor", "Social Worker", "HR Manager", "Therapist", "Coach"],
  },
  enterprising: {
    title: "Enterprising (E)",
    description: "People who are persuasive, ambitious, and enjoy leading, selling, and managing.",
    careers: ["Business Owner", "Sales Manager", "Marketing Director", "Lawyer", "Politician", "Executive"],
  },
  conventional: {
    title: "Conventional (C)",
    description: "People who are organized, detail-oriented, and enjoy working with data and systems.",
    careers: ["Accountant", "Banker", "Administrator", "Librarian", "Insurance Agent", "Office Manager"],
  },
};
