import {
  type Opportunity,
  difficultyLabels,
} from "./data";

import {
  type AcademicPortfolio,
  type Course,
  defaultPortfolio,
  calculateAcademicStats,
} from "../portfolio/types";

export type StudentProfile = {
  grade: string;
  state: string;
  career: string;
  interests: string[];
  opportunityTypes: string[];
  format: string;
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function matches(a: string, b: string) {
  return normalize(a) === normalize(b);
}

export function calculateMatch(
  opportunity: Opportunity,
  profile: StudentProfile,
  portfolio: AcademicPortfolio = defaultPortfolio,
  courses: Course[] = []
) {
  const stats = calculateAcademicStats(courses);

  const reasons: string[] = [];
  const warnings: string[] = [];
  const improvements: string[] = [];
  const academicContext: string[] = [];

  let score = 0;
  let possiblePoints = 0;

  let eligibility:
    | "Requirements Met"
    | "Needs Verification"
    | "Future Opportunity"
    | "Requirement Not Met" =
    "Needs Verification";

  let eligibilityConflict = false;

  // 1. Grade eligibility

  const grade = Number(profile.grade);

  if (
    opportunity.eligibleGrades &&
    profile.grade &&
    Number.isInteger(grade)
  ) {
    if (!opportunity.eligibleGrades.includes(grade)) {
      eligibilityConflict = true;

      const futureGrade = opportunity.eligibleGrades
        .filter((item) => item > grade)
        .sort((a, b) => a - b)[0];

      if (futureGrade !== undefined) {
        eligibility = "Future Opportunity";

        warnings.push(
          `Listed grade requirements suggest applying in grade ${futureGrade}.`
        );
      } else {
        eligibility = "Requirement Not Met";

        warnings.push(
          "Your current grade is outside the listed grade requirements."
        );
      }
    } else {
      reasons.push(
        "Your grade matches the listed grade requirements."
      );
    }
  }

  // 2. GPA eligibility

  if (opportunity.minimumGPA !== null) {
    if (stats.unweighted === null) {
      warnings.push(
        "Add your grades to check the minimum GPA requirement."
      );
    } else if (
      stats.unweighted < opportunity.minimumGPA
    ) {
      eligibilityConflict = true;
      eligibility = "Requirement Not Met";

      warnings.push(
        `Listed minimum GPA: ${opportunity.minimumGPA}. Your estimated GPA: ${stats.unweighted.toFixed(2)}.`
      );
    } else {
      reasons.push(
        "Your estimated GPA meets the listed minimum."
      );
    }
  }

  // 3. Region eligibility

  if (
    opportunity.eligibleRegions &&
    profile.state.trim()
  ) {
    const regionMatch =
      opportunity.eligibleRegions.some((region) =>
        matches(region, profile.state)
      );

    if (!regionMatch) {
      warnings.push(
        "Check whether your location meets the regional requirements."
      );
    }
  }

  // Unverified information must not definitively
  // disqualify a student.

  if (!opportunity.verified) {
    eligibility = "Needs Verification";

    warnings.push(
      "Program requirements have not been independently verified."
    );
  }

  // 4. Interest matching — 40 points

  const matchingInterests =
    opportunity.subjects.filter((subject) =>
      profile.interests.some((interest) =>
        matches(subject, interest)
      )
    );

  if (profile.interests.length > 0) {
    possiblePoints += 40;

    score +=
      (matchingInterests.length /
        Math.max(1, opportunity.subjects.length)) *
      40;

    if (matchingInterests.length > 0) {
      reasons.push(
        `Matches your interests in ${matchingInterests.join(", ")}`
      );
    }
  }

  // 5. Opportunity category — 20 points

  if (profile.opportunityTypes.length > 0) {
    possiblePoints += 20;

    if (
      profile.opportunityTypes.includes(
        opportunity.category
      )
    ) {
      score += 20;

      reasons.push(
        `Matches your preference for ${opportunity.category.toLowerCase()} opportunities.`
      );
    }
  }

  // 6. Difficulty preference — 15 points

  const difficulty =
    opportunity.difficulty !== null
      ? difficultyLabels[opportunity.difficulty]
      : "Unknown";

  if (
    portfolio.difficultyPreference !== "Any" &&
    opportunity.difficulty !== null
  ) {
    possiblePoints += 15;

    if (
      matches(
        difficulty,
        portfolio.difficultyPreference
      )
    ) {
      score += 15;

      reasons.push(
        "Matches your preferred difficulty level."
      );
    }
  }

  // 7. Format preference — 10 points

  if (
    profile.format &&
    profile.format !== "Any" &&
    opportunity.format !== "Varies"
  ) {
    possiblePoints += 10;

    if (matches(profile.format, opportunity.format)) {
      score += 10;

      reasons.push(
        "Matches your preferred program format."
      );
    }
  }

  // 8. Budget preference — 15 points

  const budgets: Record<string, number> = {
    "Free Only": 0,
    "Under $100": 100,
    "Under $500": 500,
    "Under $1000": 1000,
  };

  const budget = budgets[portfolio.budgetPreference];

  if (budget !== undefined) {
    if (opportunity.cost === null) {
      warnings.push(
        "Program cost is not yet verified."
      );
    } else {
      possiblePoints += 15;

      const affordable =
        budget === 0
          ? opportunity.cost === 0
          : opportunity.cost < budget;

      if (affordable) {
        score += 15;

        reasons.push(
          "Matches your budget preference."
        );
      } else {
        warnings.push(
          "Program cost exceeds your preferred budget."
        );
      }
    }
  }

  if (
    portfolio.budgetPreference ===
    "Financial Aid Available"
  ) {
    warnings.push(
      "Check the official website for financial aid."
    );
  }

  // 9. Skill preparation

  const matchingSkills =
    opportunity.recommendedSkills.filter((skill) =>
      portfolio.skills.some((studentSkill) =>
        matches(skill, studentSkill)
      )
    );

  const missingSkills =
    opportunity.recommendedSkills.filter(
      (skill) => !matchingSkills.includes(skill)
    );

  if (matchingSkills.length > 0) {
    reasons.push(
      `Relevant skills: ${matchingSkills.join(", ")}`
    );
  }

  if (missingSkills.length > 0) {
    improvements.push(
      `Consider developing: ${missingSkills.join(", ")}`
    );
  }

  const skillCoverage =
    portfolio.skills.length > 0 &&
    opportunity.recommendedSkills.length > 0
      ? Math.round(
          (matchingSkills.length /
            opportunity.recommendedSkills.length) *
            100
        )
      : null;

  // 10. Academic preparation

  if (stats.unweighted !== null) {
    academicContext.push(
      `Estimated unweighted GPA: ${stats.unweighted.toFixed(2)}`
    );
  }

  if (stats.weighted !== null) {
    academicContext.push(
      `Estimated weighted GPA: ${stats.weighted.toFixed(2)}`
    );
  }

  if (courses.length > 0) {
    academicContext.push(
      `${stats.honors + stats.ap + stats.ib} advanced courses`
    );
  }

  const act = Number(portfolio.act);
  const sat = Number(portfolio.sat);

  if (
    Number.isInteger(act) &&
    act >= 1 &&
    act <= 36
  ) {
    academicContext.push(`ACT: ${act}/36`);
  }

  if (
    Number.isInteger(sat) &&
    sat >= 400 &&
    sat <= 1600 &&
    sat % 10 === 0
  ) {
    academicContext.push(`SAT: ${sat}/1600`);
  }

  // 11. Relevant achievements

  const relevantAchievements =
    portfolio.achievements.filter((achievement) =>
      opportunity.subjects.some((subject) =>
        matches(subject, achievement.category)
      )
    );

  if (relevantAchievements.length > 0) {
    reasons.push(
      `${relevantAchievements.length} achievement(s) in related subjects.`
    );
  }

  // 12. Relevant experience

  const relevantExperiences =
    portfolio.experiences.filter((experience) => {
      const text = normalize(
        `${experience.title} ${experience.category} ${experience.description}`
      );

      return opportunity.recommendedExperience.some(
        (item) => text.includes(normalize(item))
      );
    });

  if (relevantExperiences.length > 0) {
    reasons.push(
      `${relevantExperiences.length} potentially relevant project(s) or experience(s).`
    );
  }

  // 13. Preparation suggestions

  if (opportunity.recommendedExperience.length > 0) {
    improvements.push(
      `Suggested experience: ${opportunity.recommendedExperience.join(", ")}`
    );
  }

  const fitScore =
    possiblePoints > 0
      ? Math.round((score / possiblePoints) * 100)
      : 0;

  return {
    score: fitScore,
    personalized: possiblePoints > 0,

    eligibility,
    eligibilityConflict,
    difficulty,

    skillCoverage,
    matchingSkills,
    missingSkills,

    relevantAchievements,
    relevantExperiences,

    academicContext,
    reasons,
    warnings,
    improvements,

    stats,
  };
}