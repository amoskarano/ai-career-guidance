import type { Grade, ClusterDefinition } from '@/types';

// KUCCPS Grade Points Mapping
export const gradePoints: Record<Grade, number> = {
  'A': 12,
  'A-': 11,
  'B+': 10,
  'B': 9,
  'B-': 8,
  'C+': 7,
  'C': 6,
  'C-': 5,
  'D+': 4,
  'D': 3,
  'D-': 2,
  'E': 1,
};

// KUCCPS Cluster Definitions (23 clusters)
export const clusterDefinitions: ClusterDefinition[] = [
  {
    number: 1,
    name: "Architecture & Building Science",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology/Geography"],
  },
  {
    number: 2,
    name: "Engineering & Technology",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology/Geography"],
  },
  {
    number: 3,
    name: "Health Sciences & Medicine",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "English/Kiswahili"],
  },
  {
    number: 4,
    name: "Computer Science & IT",
    subjects: ["Mathematics", "Physics", "AnyScience", "AnyOther"],
  },
  {
    number: 5,
    name: "Agriculture & Environmental Science",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "Agriculture/Geography"],
  },
  {
    number: 6,
    name: "Science & Mathematics",
    subjects: ["Mathematics", "AnyScience", "AnyScience", "AnyOther"],
  },
  {
    number: 7,
    name: "Veterinary Medicine & Animal Health",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "Agriculture/Geography"],
  },
  {
    number: 8,
    name: "Business & Commerce",
    subjects: ["Mathematics", "English", "AnyScience", "AnyOther"],
  },
  {
    number: 9,
    name: "Law & Legal Studies",
    subjects: ["English", "Kiswahili", "AnyHumanity", "AnyOther"],
  },
  {
    number: 10,
    name: "Education (Science)",
    subjects: ["Mathematics", "AnyScience", "AnyScience", "AnyOther"],
  },
  {
    number: 11,
    name: "Education (Arts)",
    subjects: ["English", "AnyHumanity", "AnyScience", "AnyOther"],
  },
  {
    number: 12,
    name: "Business Information Technology",
    subjects: ["Mathematics", "AnyScience", "AnyScience", "AnyOther"],
  },
  {
    number: 13,
    name: "Hospitality & Tourism",
    subjects: ["AnyHumanity", "AnyHumanity", "AnyScience", "AnyOther"],
  },
  {
    number: 14,
    name: "Journalism & Media Studies",
    subjects: ["English", "AnyScience", "AnyHumanity", "AnyOther"],
  },
  {
    number: 15,
    name: "Languages & Linguistics",
    subjects: ["English", "Kiswahili", "AnyHumanity", "AnyOther"],
  },
  {
    number: 16,
    name: "Economics & Statistics",
    subjects: ["Mathematics", "AnyScience", "AnyHumanity", "AnyOther"],
  },
  {
    number: 17,
    name: "Geography & Earth Sciences",
    subjects: ["Geography", "AnyScience", "AnyHumanity", "AnyOther"],
  },
  {
    number: 18,
    name: "Applied Sciences",
    subjects: ["Mathematics", "AnyScience", "AnyHumanity", "AnyOther"],
  },
  {
    number: 19,
    name: "Social Sciences & Humanities",
    subjects: ["AnyHumanity", "AnyHumanity", "AnyHumanity", "AnyOther"],
  },
  {
    number: 20,
    name: "Design & Creative Arts",
    subjects: ["AnyScience", "AnyScience", "AnyHumanity", "AnyOther"],
  },
  {
    number: 21,
    name: "Pharmacy & Pharmaceutical Sciences",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "English"],
  },
  {
    number: 22,
    name: "Nursing & Midwifery",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "English"],
  },
  {
    number: 23,
    name: "Medical Laboratory Sciences",
    subjects: ["Biology", "Chemistry", "Mathematics/Physics", "English"],
  },
];

// Subject categories for cluster calculation
export const subjectCategories = {
  sciences: ["Physics", "Chemistry", "Biology"],
  humanities: ["History", "Geography", "CRE", "IRE", "HRE"],
  languages: ["English", "Kiswahili"],
  technical: ["Agriculture", "Business", "Computer", "Aviation", "Building"],
};

// Get grade point from grade
export function getGradePoint(grade: Grade): number {
  return gradePoints[grade] || 0;
}

// Calculate cluster points for a specific cluster
export function calculateClusterPoints(
  subjects: Record<string, Grade>,
  clusterNumber: number
): number {
  const cluster = clusterDefinitions.find((c) => c.number === clusterNumber);
  if (!cluster) return 0;

  const subjectPoints: number[] = [];

  cluster.subjects.forEach((subjectReq) => {
    let point = 0;

    if (subjectReq.includes("/")) {
      // Alternative subjects (e.g., "Biology/Geography")
      const alternatives = subjectReq.split("/");
      const bestGrade = alternatives
        .map((s) => subjects[s])
        .filter(Boolean)
        .sort((a, b) => gradePoints[b] - gradePoints[a])[0];
      point = bestGrade ? gradePoints[bestGrade] : 0;
    } else if (subjectReq === "AnyScience") {
      // Best science subject
      const scienceGrades = subjectCategories.sciences
        .map((s) => subjects[s])
        .filter(Boolean);
      const bestGrade = scienceGrades.sort((a, b) => gradePoints[b] - gradePoints[a])[0];
      point = bestGrade ? gradePoints[bestGrade] : 0;
    } else if (subjectReq === "AnyHumanity") {
      // Best humanity subject
      const humanityGrades = subjectCategories.humanities
        .map((s) => subjects[s])
        .filter(Boolean);
      const bestGrade = humanityGrades.sort((a, b) => gradePoints[b] - gradePoints[a])[0];
      point = bestGrade ? gradePoints[bestGrade] : 0;
    } else if (subjectReq === "AnyOther") {
      // Best remaining subject not already counted
      const usedSubjects = new Set(cluster.subjects.filter((s) => !s.includes("Any")));
      const remainingGrades = Object.entries(subjects)
        .filter(([subj]) => !usedSubjects.has(subj))
        .map(([_, grade]) => grade);
      const bestGrade = remainingGrades.sort((a, b) => gradePoints[b] - gradePoints[a])[0];
      point = bestGrade ? gradePoints[bestGrade] : 0;
    } else {
      // Direct subject match
      const grade = subjects[subjectReq];
      point = grade ? gradePoints[grade] : 0;
    }

    subjectPoints.push(point);
  });

  // KUCCPS Formula: Weighted Cluster Point = √(Σ(Xs * Ps)) / 48 * 12
  // Simplified: Sum of 4 best subjects, normalized
  const sumPoints = subjectPoints.reduce((sum, p) => sum + p, 0);
  const weightedPoints = Math.sqrt(sumPoints * 12) / Math.sqrt(48) * 12;
  
  return Math.round(weightedPoints * 100) / 100;
}

// Calculate all cluster points
export function calculateAllClusterPoints(
  subjects: Record<string, Grade>
): Record<string, number> {
  const clusterPoints: Record<string, number> = {};

  clusterDefinitions.forEach((cluster) => {
    clusterPoints[`CLUSTER_${cluster.number}`] = calculateClusterPoints(subjects, cluster.number);
  });

  return clusterPoints;
}

// Get eligible clusters based on minimum points
export function getEligibleClusters(
  subjects: Record<string, Grade>,
  minPoints: number = 30
): { cluster: ClusterDefinition; points: number }[] {
  const eligible: { cluster: ClusterDefinition; points: number }[] = [];

  clusterDefinitions.forEach((cluster) => {
    const points = calculateClusterPoints(subjects, cluster.number);
    if (points >= minPoints) {
      eligible.push({ cluster, points });
    }
  });

  return eligible.sort((a, b) => b.points - a.points);
}

// Subject options for KCSE
export const kcseSubjects = [
  { code: "MAT", name: "Mathematics", category: "compulsory" },
  { code: "ENG", name: "English", category: "compulsory" },
  { code: "KIS", name: "Kiswahili", category: "compulsory" },
  { code: "BIO", name: "Biology", category: "science" },
  { code: "PHY", name: "Physics", category: "science" },
  { code: "CHE", name: "Chemistry", category: "science" },
  { code: "GEO", name: "Geography", category: "humanity" },
  { code: "HIS", name: "History", category: "humanity" },
  { code: "CRE", name: "Christian Religious Education", category: "humanity" },
  { code: "IRE", name: "Islamic Religious Education", category: "humanity" },
  { code: "HRE", name: "Hindu Religious Education", category: "humanity" },
  { code: "AGR", name: "Agriculture", category: "technical" },
  { code: "BST", name: "Business Studies", category: "technical" },
  { code: "COM", name: "Computer Studies", category: "technical" },
  { code: "AVI", name: "Aviation Technology", category: "technical" },
  { code: "BDG", name: "Building Construction", category: "technical" },
  { code: "FNU", name: "French", category: "language" },
  { code: "GER", name: "German", category: "language" },
  { code: "ARB", name: "Arabic", category: "language" },
  { code: "CHI", name: "Chinese", category: "language" },
];

// Grade options
export const gradeOptions: Grade[] = [
  'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E'
];
