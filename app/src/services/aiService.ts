import type { Career, CareerRecommendation, BigFiveResult, RIASECResult, DecisionNode } from '@/types';
import { careers, getCoursesForCareer } from '@/data/careersData';
import { calculateAllClusterPoints, getEligibleClusters } from '@/data/kuccpsData';

// AI Recommendation Service
// Simulates OpenAI GPT-4 integration for career recommendations

interface StudentData {
  bigFive: BigFiveResult;
  riasec: RIASECResult;
  kcseSubjects: Record<string, string>;
  interests?: string[];
}

interface RecommendationInput {
  studentData: StudentData;
  topN?: number;
}

// Calculate similarity between student profile and career requirements
function calculateCareerMatch(
  career: Career,
  bigFive: BigFiveResult,
  riasec: RIASECResult
): number {
  // RIASEC similarity (cosine similarity)
  const riasecKeys = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'] as const;
  
  let riasecDotProduct = 0;
  let riasecMagnitude1 = 0;
  let riasecMagnitude2 = 0;

  riasecKeys.forEach((key) => {
    const studentScore = riasec[key];
    const careerScore = career.riasecProfile[key];
    riasecDotProduct += studentScore * careerScore;
    riasecMagnitude1 += studentScore * studentScore;
    riasecMagnitude2 += careerScore * careerScore;
  });

  const riasecSimilarity = riasecDotProduct / (Math.sqrt(riasecMagnitude1) * Math.sqrt(riasecMagnitude2) || 1);

  // Big Five trait alignment
  const bigFiveKeys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'] as const;
  let bigFiveScore = 0;
  let bigFiveCount = 0;

  bigFiveKeys.forEach((key) => {
    const required = career.requiredTraits[key];
    if (required !== undefined) {
      const studentScore = bigFive[key];
      // Calculate how well student meets the requirement
      const alignment = 100 - Math.abs(studentScore - required);
      bigFiveScore += alignment;
      bigFiveCount++;
    }
  });

  const bigFiveAlignment = bigFiveCount > 0 ? bigFiveScore / bigFiveCount / 100 : 0.5;

  // Weighted combination (60% RIASEC, 40% Big Five)
  const matchScore = riasecSimilarity * 0.6 + bigFiveAlignment * 0.4;

  return Math.round(matchScore * 100);
}

// Generate AI reasoning for recommendation
function generateReasoning(
  career: Career,
  bigFive: BigFiveResult,
  riasec: RIASECResult,
  matchScore: number
): string {
  const reasons: string[] = [];

  // RIASEC alignment
  const riasecKeys = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'];
  const topStudentRIASEC = [...riasecKeys].sort((a, b) => riasec[b as keyof RIASECResult] - riasec[a as keyof RIASECResult])[0];
  const topCareerRIASEC = [...riasecKeys].sort((a, b) => career.riasecProfile[b as keyof RIASECResult] - career.riasecProfile[a as keyof RIASECResult])[0];

  if (topStudentRIASEC === topCareerRIASEC) {
    reasons.push(`Your strongest interest area (${topStudentRIASEC}) aligns perfectly with this career.`);
  }

  // Big Five alignment
  if (career.requiredTraits.openness && bigFive.openness >= career.requiredTraits.openness - 10) {
    reasons.push("Your creative and open-minded nature suits this field well.");
  }

  if (career.requiredTraits.conscientiousness && bigFive.conscientiousness >= career.requiredTraits.conscientiousness - 10) {
    reasons.push("Your organized and diligent approach is ideal for this career.");
  }

  if (career.requiredTraits.extraversion && bigFive.extraversion >= career.requiredTraits.extraversion - 10) {
    reasons.push("Your outgoing personality will help you thrive in this people-oriented role.");
  }

  if (career.requiredTraits.agreeableness && bigFive.agreeableness >= career.requiredTraits.agreeableness - 10) {
    reasons.push("Your cooperative and helpful nature is a great fit for this career.");
  }

  // Market demand
  if (career.marketDemand === 'HIGH') {
    reasons.push("This career is in high demand in Kenya's growing job market.");
  }

  return reasons.join(' ') || `This career matches your profile with a ${matchScore}% compatibility score.`;
}

// Generate trait alignment details
function generateTraitAlignment(
  career: Career,
  bigFive: BigFiveResult,
  riasec: RIASECResult
): Record<string, 'high_match' | 'medium_match' | 'low_match'> {
  const alignment: Record<string, 'high_match' | 'medium_match' | 'low_match'> = {};

  // RIASEC alignment
  const riasecKeys = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'] as const;
  riasecKeys.forEach((key) => {
    const diff = Math.abs(riasec[key] - career.riasecProfile[key]);
    if (diff <= 20) {
      alignment[key] = 'high_match';
    } else if (diff <= 40) {
      alignment[key] = 'medium_match';
    } else {
      alignment[key] = 'low_match';
    }
  });

  // Big Five alignment
  const bigFiveKeys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'] as const;
  bigFiveKeys.forEach((key) => {
    const required = career.requiredTraits[key];
    if (required !== undefined) {
      const diff = Math.abs(bigFive[key] - required);
      if (diff <= 15) {
        alignment[key] = 'high_match';
      } else if (diff <= 30) {
        alignment[key] = 'medium_match';
      } else {
        alignment[key] = 'low_match';
      }
    }
  });

  return alignment;
}

// Get similar careers
function getSimilarCareers(career: Career, excludeId: string): string[] {
  return careers
    .filter((c) => c.id !== excludeId && c.sector === career.sector)
    .slice(0, 3)
    .map((c) => c.title);
}

// Generate career pathway
function generatePathway(career: Career): {
  recommendedCourse: string;
  alternativeCourses: string[];
  keySkillsToDevelop: string[];
  estimatedYearsToProficiency: number;
} {
  const careerCourses = getCoursesForCareer(career.id);
  const recommended = careerCourses[0];
  const alternatives = careerCourses.slice(1, 3);

  return {
    recommendedCourse: recommended?.title || `Bachelor's in ${career.sector}`,
    alternativeCourses: alternatives.map((c) => c.title),
    keySkillsToDevelop: career.skillsRequired.slice(0, 5),
    estimatedYearsToProficiency: career.educationRequired.includes('Master') ? 6 : 4,
  };
}

// Generate market outlook
function generateMarketOutlook(career: Career): {
  demandLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  growthProjection: string;
  avgEntrySalaryKes: number;
} {
  return {
    demandLevel: career.marketDemand,
    growthProjection: career.growthProjection,
    avgEntrySalaryKes: career.avgSalaryMin,
  };
}

// Generate risks
function generateRisks(career: Career): string[] {
  const risks: string[] = [];

  if (career.marketDemand === 'LOW') {
    risks.push('Limited job opportunities in the current market');
  }

  if (career.avgSalaryMax < 100000) {
    risks.push('Lower salary potential compared to other careers');
  }

  if (career.sector === 'Technology') {
    risks.push('Rapid technology changes require continuous learning');
  }

  if (career.educationRequired.includes('6')) {
    risks.push('Longer education period required');
  }

  return risks.length > 0 ? risks : ['Competitive job market'];
}

// Main recommendation function
export async function generateCareerRecommendations(
  input: RecommendationInput
): Promise<CareerRecommendation[]> {
  const { studentData, topN = 5 } = input;
  const { bigFive, riasec, kcseSubjects } = studentData;

  // Calculate cluster points
  const clusterPoints = calculateAllClusterPoints(kcseSubjects as Record<string, any>);
  const eligibleClusters = getEligibleClusters(kcseSubjects as Record<string, any>, 25);
  const eligibleClusterNumbers = eligibleClusters.map((c) => c.cluster.number);

  // Calculate match scores for all careers
  const scoredCareers = careers.map((career) => {
    const matchScore = calculateCareerMatch(career, bigFive, riasec);
    return { career, matchScore };
  });

  // Sort by match score
  scoredCareers.sort((a, b) => b.matchScore - a.matchScore);

  // Generate recommendations
  const recommendations: CareerRecommendation[] = scoredCareers
    .slice(0, topN)
    .map(({ career, matchScore }, index) => {
      // Check if student is eligible based on cluster points
      const careerCourses = getCoursesForCareer(career.id);
      const eligibleCourse = careerCourses.find(
        (c) =>
          eligibleClusterNumbers.includes(c.clusterNumber) &&
          clusterPoints[`CLUSTER_${c.clusterNumber}`] >= c.minClusterPoints
      );

      const clusterEligible = eligibleCourse !== undefined;

      return {
        id: `rec-${Date.now()}-${index}`,
        userId: 'current-user',
        career,
        matchScore,
        confidence: matchScore >= 80 ? 'high' : matchScore >= 60 ? 'medium' : 'low',
        reasoning: generateReasoning(career, bigFive, riasec, matchScore),
        traitAlignment: generateTraitAlignment(career, bigFive, riasec),
        marketOutlook: generateMarketOutlook(career),
        pathway: generatePathway(career),
        risks: generateRisks(career),
        similarCareers: getSimilarCareers(career, career.id),
        clusterEligible,
        isSaved: false,
        createdAt: new Date().toISOString(),
      };
    });

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return recommendations;
}

// Generate decision tree for explainable AI
export function generateDecisionTree(
  career: Career,
  bigFive: BigFiveResult,
  riasec: RIASECResult,
  kcseSubjects: Record<string, string>
): DecisionNode {
  const eligibleClusters = getEligibleClusters(kcseSubjects as Record<string, any>, 25);

  const tree: DecisionNode = {
    id: 'root',
    type: 'check',
    label: 'Student Profile Analysis',
    status: 'pass',
    children: [
      {
        id: 'riasec-check',
        type: 'check',
        label: 'RIASEC Interest Match',
        status: 'pass',
        explanation: `Your top interest: ${Object.entries(riasec).sort((a, b) => b[1] - a[1])[0][0]}`,
        children: [
          {
            id: 'bigfive-check',
            type: 'check',
            label: 'Personality Traits',
            status: 'pass',
            explanation: `Strong in: ${Object.entries(bigFive).sort((a, b) => b[1] - a[1])[0][0]}`,
            children: [
              {
                id: 'academic-check',
                type: 'check',
                label: 'Academic Eligibility',
                status: eligibleClusters.length > 0 ? 'pass' : 'fail',
                explanation: `Eligible for ${eligibleClusters.length} clusters`,
                children: [
                  {
                    id: 'market-check',
                    type: 'check',
                    label: 'Market Demand',
                    status: career.marketDemand === 'HIGH' ? 'pass' : 'partial',
                    explanation: `${career.marketDemand} demand in Kenya`,
                    children: [
                      {
                        id: 'result',
                        type: 'result',
                        label: career.title,
                        status: 'pass',
                        score: calculateCareerMatch(career, bigFive, riasec),
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };

  return tree;
}

// Generate profile summary
export function generateProfileSummary(
  bigFive: BigFiveResult,
  riasec: RIASECResult
): string {
  const topRIASEC = Object.entries(riasec).sort((a, b) => b[1] - a[1])[0];
  const topBigFive = Object.entries(bigFive).sort((a, b) => b[1] - a[1])[0];

  const summaries: Record<string, string> = {
    realistic: 'hands-on, practical problem-solver',
    investigative: 'analytical, research-oriented thinker',
    artistic: 'creative, expressive individual',
    social: 'people-oriented, helpful communicator',
    enterprising: 'ambitious, persuasive leader',
    conventional: 'organized, detail-focused professional',
  };

  const bigFiveDescriptions: Record<string, string> = {
    openness: 'open to new experiences and ideas',
    conscientiousness: 'organized and dependable',
    extraversion: 'outgoing and energetic',
    agreeableness: 'cooperative and compassionate',
    neuroticism: 'emotionally sensitive',
  };

  return `You are a ${summaries[topRIASEC[0]]} who is ${bigFiveDescriptions[topBigFive[0]]}. Your profile suggests strong potential in careers that value ${topRIASEC[0]} skills and ${topBigFive[0]} traits.`;
}

// Generate development areas
export function generateDevelopmentAreas(
  career: Career,
  bigFive: BigFiveResult,
  riasec: RIASECResult
): string[] {
  const areas: string[] = [];

  // Check for low Big Five traits that are important for the career
  const bigFiveKeys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'] as const;
  bigFiveKeys.forEach((key) => {
    const required = career.requiredTraits[key];
    if (required !== undefined && bigFive[key] < required - 20) {
      areas.push(`Develop your ${key} through practice and self-awareness`);
    }
  });

  // Check for RIASEC mismatches
  const riasecKeys = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'] as const;
  riasecKeys.forEach((key) => {
    if (career.riasecProfile[key] > 70 && riasec[key] < 50) {
      areas.push(`Explore ${key} activities to build interest in this area`);
    }
  });

  // Add skill development suggestions
  if (career.skillsRequired.length > 0) {
    areas.push(`Start learning: ${career.skillsRequired.slice(0, 3).join(', ')}`);
  }

  return areas.length > 0 ? areas : ['Continue developing your strengths through practice'];
}
