export type Achievement = {
  id: string;
  title: string;
  category: string;
  level: string;
  year: string;
};

export type Experience = {
  id: string;
  title: string;
  category: string;
  description: string;
};

export type AcademicPortfolio = {
  act: string;
  sat: string;
  skills: string[];
  achievements: Achievement[];
  experiences: Experience[];
  difficultyPreference: string;
  budgetPreference: string;
};

export type Course = {
  id: number;
  name: string;
  grade: string;
  level: string;
};

export const defaultPortfolio: AcademicPortfolio = {
  act: "",
  sat: "",
  skills: [],
  achievements: [],
  experiences: [],
  difficultyPreference: "Any",
  budgetPreference: "Any",
};

export const gradePoints: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
};

export const courseWeights: Record<string, number> = {
  Regular: 0,
  Honors: 0.5,
  AP: 1,
  IB: 1,
};

export function calculateAcademicStats(courses: Course[]) {
  const validCourses = courses.filter(
    (course) => course.grade in gradePoints
  );

  const total = validCourses.length;

  const unweighted = total
    ? validCourses.reduce(
        (sum, course) => sum + gradePoints[course.grade],
        0
      ) / total
    : null;

  const weighted = total
    ? validCourses.reduce((sum, course) => {
        const base = gradePoints[course.grade];

        const bonus =
          course.grade === "F"
            ? 0
            : courseWeights[course.level] || 0;

        return sum + base + bonus;
      }, 0) / total
    : null;

  return {
    unweighted,
    weighted,
    total,
    honors: courses.filter(
      (course) => course.level === "Honors"
    ).length,
    ap: courses.filter(
      (course) => course.level === "AP"
    ).length,
    ib: courses.filter(
      (course) => course.level === "IB"
    ).length,
  };
}