export type Difficulty =
  | 1
  | 2
  | 3
  | 4
  | 5;

export type Opportunity = {
  id: number;
  name: string;
  organization: string;
  category: string;
  subjects: string[];
  description: string;
  website: string;

  // Eligibility
  eligibleGrades: number[] | null;
  minimumGPA: number | null;
  eligibleRegions: string[] | null;
  eligibilityNotes: string[];

  // Competitiveness
  difficulty: Difficulty | null;
  recommendedSkills: string[];
  recommendedExperience: string[];

  // Program Information
  format: "Virtual" | "In Person" | "Hybrid" | "Varies";
  cost: number | null;
  deadline: string | null;
  duration: string;

  // Data Verification
  verified: boolean;
  lastVerified: string | null;
};

export const difficultyLabels: Record<Difficulty, string> = {
  1: "Accessible",
  2: "Moderate",
  3: "Competitive",
  4: "Highly Competitive",
  5: "Extremely Competitive",
};

export const opportunities: Opportunity[] = [
  {
    id: 1,
    name: "MITES Summer",
    organization: "MIT",
    category: "Summer Program",
    subjects: [
      "STEM",
      "Engineering",
      "Computer Science",
      "Mathematics",
      "Science",
    ],
    description:
      "An intensive STEM enrichment and college preparation program.",
    website: "https://mites.mit.edu/",

    eligibleGrades: [11],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Check current citizenship and residency requirements.",
      "Designed for students applying during junior year.",
    ],

    difficulty: 5,
    recommendedSkills: [
      "Mathematics",
      "Scientific Reasoning",
      "Problem Solving",
    ],
    recommendedExperience: [
      "STEM coursework",
      "Academic extracurriculars",
      "Community involvement",
    ],

    format: "In Person",
    cost: null,
    deadline: null,
    duration: "Summer program",

    verified: false,
    lastVerified: null,
  },
  {
    id: 2,
    name: "Research Science Institute",
    organization: "Center for Excellence in Education",
    category: "Research",
    subjects: [
      "Science",
      "Mathematics",
      "Engineering",
      "Computer Science",
      "Research",
    ],
    description:
      "An advanced summer program combining scientific research and academic instruction.",
    website: "https://www.cee.org/",

    eligibleGrades: [11],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Application requirements vary by country.",
      "Verify current academic and grade-level requirements.",
    ],

    difficulty: 5,
    recommendedSkills: [
      "Mathematics",
      "Research",
      "Scientific Writing",
      "Problem Solving",
    ],
    recommendedExperience: [
      "Independent research",
      "Advanced STEM coursework",
      "Science competitions",
    ],

    format: "In Person",
    cost: null,
    deadline: null,
    duration: "Summer program",

    verified: false,
    lastVerified: null,
  },
  {
    id: 3,
    name: "MIT THINK Scholars",
    organization: "MIT",
    category: "Competition",
    subjects: [
      "STEM",
      "Engineering",
      "Computer Science",
      "Research",
    ],
    description:
      "Supports innovative student-led science and technology projects.",
    website: "https://think.mit.edu/",

    eligibleGrades: [9, 10, 11, 12],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Requires a proposed STEM project.",
      "Verify current residency and team requirements.",
    ],

    difficulty: 4,
    recommendedSkills: [
      "Research",
      "Project Development",
      "Technical Writing",
    ],
    recommendedExperience: [
      "Independent STEM projects",
      "Engineering design",
      "Programming",
    ],

    format: "Varies",
    cost: null,
    deadline: null,
    duration: "Project-based program",

    verified: false,
    lastVerified: null,
  },
  {
    id: 4,
    name: "USA Computing Olympiad",
    organization: "USACO",
    category: "Competition",
    subjects: ["Computer Science", "Mathematics"],
    description:
      "Competitive programming contests with progressive difficulty levels.",
    website: "https://usaco.org/",

    eligibleGrades: null,
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Contest participation and national team eligibility differ.",
      "Check official participation rules.",
    ],

    difficulty: 1,
    recommendedSkills: [
      "Programming",
      "Algorithms",
      "Data Structures",
      "Problem Solving",
    ],
    recommendedExperience: [
      "Python, Java, or C++",
      "Competitive programming practice",
    ],

    format: "Virtual",
    cost: null,
    deadline: null,
    duration: "Multiple contests",

    verified: false,
    lastVerified: null,
  },
  {
    id: 5,
    name: "Summer Academy for Math and Science",
    organization: "Carnegie Mellon University",
    category: "Summer Program",
    subjects: [
      "Mathematics",
      "Science",
      "Engineering",
      "STEM",
    ],
    description:
      "A pre-college academic enrichment program focused on STEM.",
    website: "https://www.cmu.edu/pre-college/",

    eligibleGrades: null,
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Verify current grade, age, and residency requirements.",
    ],

    difficulty: 4,
    recommendedSkills: [
      "Mathematics",
      "Scientific Reasoning",
    ],
    recommendedExperience: [
      "STEM coursework",
      "Academic extracurriculars",
    ],

    format: "In Person",
    cost: null,
    deadline: null,
    duration: "Summer program",

    verified: false,
    lastVerified: null,
  },
  {
    id: 6,
    name: "QuestBridge College Prep Scholars",
    organization: "QuestBridge",
    category: "College Preparation",
    subjects: ["College Admissions", "Academics"],
    description:
      "College preparation resources for eligible high-achieving students.",
    website: "https://www.questbridge.org/",

    eligibleGrades: [11],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Financial circumstances are considered.",
      "Verify current academic and residency requirements.",
    ],

    difficulty: 4,
    recommendedSkills: [
      "Academic Writing",
      "Communication",
    ],
    recommendedExperience: [
      "Strong academic coursework",
      "Extracurricular involvement",
    ],

    format: "Varies",
    cost: null,
    deadline: null,
    duration: "College preparation program",

    verified: false,
    lastVerified: null,
  },
  {
    id: 7,
    name: "Congressional App Challenge",
    organization: "United States Congress",
    category: "Competition",
    subjects: ["Computer Science", "Engineering"],
    description:
      "An opportunity for students to develop and present original applications.",
    website: "https://www.congressionalappchallenge.us/",

    eligibleGrades: [6, 7, 8, 9, 10, 11, 12],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Congressional district participation varies.",
      "Verify current district and submission requirements.",
    ],

    difficulty: 3,
    recommendedSkills: [
      "Programming",
      "Application Development",
      "User Interface Design",
    ],
    recommendedExperience: [
      "Personal coding projects",
      "Application development",
    ],

    format: "Varies",
    cost: null,
    deadline: null,
    duration: "Annual competition",

    verified: false,
    lastVerified: null,
  },
  {
    id: 8,
    name: "Regeneron International Science and Engineering Fair",
    organization: "Society for Science",
    category: "Competition",
    subjects: [
      "Science",
      "Engineering",
      "Research",
    ],
    description:
      "An international science competition reached through affiliated science fairs.",
    website: "https://www.societyforscience.org/isef/",

    eligibleGrades: [9, 10, 11, 12],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Requires qualification through an affiliated fair.",
      "Additional age and project requirements apply.",
    ],

    difficulty: 5,
    recommendedSkills: [
      "Research",
      "Scientific Writing",
      "Data Analysis",
      "Presentation",
    ],
    recommendedExperience: [
      "Science fair participation",
      "Independent research",
      "Experimental design",
    ],

    format: "In Person",
    cost: null,
    deadline: null,
    duration: "Annual competition",

    verified: false,
    lastVerified: null,
  },
  {
    id: 9,
    name: "The Coolidge Scholarship",
    organization: "Coolidge Foundation",
    category: "Scholarship",
    subjects: ["Academics", "Leadership"],
    description:
      "A competitive undergraduate scholarship emphasizing academic excellence.",
    website: "https://coolidgescholars.org/",

    eligibleGrades: [11],
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Verify citizenship and application requirements.",
    ],

    difficulty: 5,
    recommendedSkills: [
      "Academic Writing",
      "Critical Thinking",
      "Leadership",
    ],
    recommendedExperience: [
      "Academic achievements",
      "Community service",
    ],

    format: "Varies",
    cost: null,
    deadline: null,
    duration: "Undergraduate scholarship",

    verified: false,
    lastVerified: null,
  },
  {
    id: 10,
    name: "Cameron Impact Scholarship",
    organization: "Bryan Cameron Education Foundation",
    category: "Scholarship",
    subjects: [
      "Leadership",
      "Community Service",
      "Academics",
    ],
    description:
      "A merit-based scholarship emphasizing leadership and community impact.",
    website: "https://www.bryancameroneducationfoundation.org/",

    eligibleGrades: null,
    minimumGPA: null,
    eligibleRegions: null,
    eligibilityNotes: [
      "Verify current graduation-year, GPA, and citizenship requirements.",
    ],

    difficulty: 5,
    recommendedSkills: [
      "Leadership",
      "Communication",
      "Organization",
    ],
    recommendedExperience: [
      "Leadership positions",
      "Community service",
      "Academic achievements",
    ],

    format: "Varies",
    cost: null,
    deadline: null,
    duration: "Undergraduate scholarship",

    verified: false,
    lastVerified: null,
  },
];