"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

import {
  GraduationCap,
  TrendingUp,
  BookOpen,
  Trophy,
  Code2,
  Plus,
  Trash2,
  CheckCircle2,
  Briefcase,
  Target,
} from "lucide-react";

import {
  defaultPortfolio,
  calculateAcademicStats,
  type AcademicPortfolio,
  type Course,
} from "./types";

const suggestedSkills = [
  "Python",
  "Java",
  "JavaScript",
  "C++",
  "Arduino",
  "Programming",
  "Algorithms",
  "Data Structures",
  "Mathematics",
  "Research",
  "Scientific Writing",
  "Data Analysis",
  "Public Speaking",
  "Leadership",
  "Engineering Design",
  "Web Development",
  "Application Development",
  "Problem Solving",
  "Communication",
  "Project Development",
];

const achievementCategories = [
  "Academics",
  "STEM",
  "Research",
  "Engineering",
  "Computer Science",
  "Leadership",
  "Community Service",
  "Public Speaking",
  "Athletics",
  "Arts",
  "Other",
];

const achievementLevels = [
  "School",
  "Local",
  "Regional",
  "State",
  "National",
  "International",
];

const experienceCategories = [
  "Research",
  "Personal Project",
  "Robotics",
  "Internship",
  "Employment",
  "Volunteering",
  "Extracurricular",
  "Other",
];

const inputStyle =
  "w-full rounded-xl border border-white/10 bg-[#080b14] p-3 text-white outline-none focus:border-indigo-500";

const sectionStyle =
  "mt-6 rounded-2xl border border-white/10 bg-[#111624] p-6";

export default function PortfolioPage() {
  const [portfolio, setPortfolio] =
    useState<AcademicPortfolio>(defaultPortfolio);

  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [customSkill, setCustomSkill] = useState("");

  const [achievementTitle, setAchievementTitle] =
    useState("");

  const [achievementCategory, setAchievementCategory] =
    useState("Academics");

  const [achievementLevel, setAchievementLevel] =
    useState("School");

const [achievementYear, setAchievementYear] =
    useState("");

  const [experienceTitle, setExperienceTitle] =
    useState("");

  const [experienceCategory, setExperienceCategory] =
    useState("Personal Project");

  const [experienceDescription, setExperienceDescription] =
    useState("");

 useEffect(() => {
    setAchievementYear(String(new Date().getFullYear()));

    try {
      const savedPortfolio = localStorage.getItem(
        "academic-portfolio"
      );

      const savedCourses = localStorage.getItem(
        "student-courses"
      );

      if (savedPortfolio) {
        setPortfolio({
          ...defaultPortfolio,
          ...JSON.parse(savedPortfolio),
        });
      }

      if (savedCourses) {
        setCourses(JSON.parse(savedCourses));
      }
    } catch {
      console.error("Unable to load academic information.");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "academic-portfolio",
        JSON.stringify(portfolio)
      );
    }
  }, [portfolio, loaded]);

  function update<K extends keyof AcademicPortfolio>(
    key: K,
    value: AcademicPortfolio[K]
  ) {
    setPortfolio((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function toggleSkill(skill: string) {
    setPortfolio((previous) => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter((item) => item !== skill)
        : [...previous.skills, skill],
    }));
  }

  function addCustomSkill() {
    const skill = customSkill.trim();

    if (!skill) return;

    if (
      portfolio.skills.some(
        (item) => item.toLowerCase() === skill.toLowerCase()
      )
    ) {
      setCustomSkill("");
      return;
    }

    update("skills", [...portfolio.skills, skill]);
    setCustomSkill("");
  }

  function addAchievement() {
    if (!achievementTitle.trim()) return;

    update("achievements", [
      ...portfolio.achievements,
      {
        id: crypto.randomUUID(),
        title: achievementTitle.trim(),
        category: achievementCategory,
        level: achievementLevel,
        year: achievementYear,
      },
    ]);

    setAchievementTitle("");
  }

  function removeAchievement(id: string) {
    update(
      "achievements",
      portfolio.achievements.filter(
        (item) => item.id !== id
      )
    );
  }

  function addExperience() {
    if (!experienceTitle.trim()) return;

    update("experiences", [
      ...portfolio.experiences,
      {
        id: crypto.randomUUID(),
        title: experienceTitle.trim(),
        category: experienceCategory,
        description: experienceDescription.trim(),
      },
    ]);

    setExperienceTitle("");
    setExperienceDescription("");
  }

  function removeExperience(id: string) {
    update(
      "experiences",
      portfolio.experiences.filter(
        (item) => item.id !== id
      )
    );
  }

  function updateTestScore(
    key: "act" | "sat",
    value: string
  ) {
    if (value === "") {
      update(key, "");
      return;
    }

    const number = Number(value);
    const maximum = key === "act" ? 36 : 1600;

    if (
      Number.isInteger(number) &&
      number >= 0 &&
      number <= maximum
    ) {
      update(key, value);
    }
  }

  const stats = calculateAcademicStats(courses);

  const summary = [
    {
      label: "Unweighted GPA",
      value: stats.unweighted?.toFixed(2) ?? "—",
      icon: GraduationCap,
    },
    {
      label: "Weighted GPA",
      value: stats.weighted?.toFixed(2) ?? "—",
      icon: TrendingUp,
    },
    {
      label: "Advanced Courses",
      value: stats.honors + stats.ap + stats.ib,
      icon: BookOpen,
    },
    {
      label: "Achievements",
      value: portfolio.achievements.length,
      icon: Trophy,
    },
  ];

  const allSkills = Array.from(
    new Set([...suggestedSkills, ...portfolio.skills])
  );

  return (
    <main className="p-8">

      {/* Header */}
      <p className="text-sm font-semibold tracking-widest text-indigo-400">
        YOUR ACADEMIC JOURNEY
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Academic Portfolio
      </h1>

      <p className="mt-2 text-slate-400">
        Manage your academic record, skills, experience,
        and achievements.
      </p>

      {/* Summary Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {summary.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-[#111624] p-5"
            >
              <div className="mb-4 w-fit rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                <Icon size={22} />
              </div>

              <p className="text-sm text-slate-400">
                {item.label}
              </p>

              <p className="mt-2 text-3xl font-bold">
                {item.value}
              </p>
            </motion.div>
          );
        })}

      </div>

      {/* Course Rigor */}
      <section className={sectionStyle}>

        <div className="flex flex-wrap items-center justify-between gap-4">

          <h2 className="text-xl font-bold">
            Academic Record
          </h2>

          <Link
            href="/dashboard/gpa"
            className="text-sm text-indigo-400 hover:text-indigo-300"
          >
            Manage Courses →
          </Link>

        </div>

        <p className="mt-2 text-sm text-slate-400">
          Automatically calculated from your GPA calculator.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">

          {[
            ["Total Graded Courses", stats.total],
            ["Honors Courses", stats.honors],
            ["AP Courses", stats.ap],
            ["IB Courses", stats.ib],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl bg-[#080b14] p-4"
            >
              <p className="text-sm text-slate-400">
                {label}
              </p>

              <p className="mt-2 text-2xl font-bold">
                {value}
              </p>
            </div>
          ))}

        </div>

        <p className="mt-4 text-xs text-slate-500">
          GPA estimates use equal course credits and the
          platform's default weighting system.
        </p>

      </section>

      {/* Standardized Testing */}
      <section className={sectionStyle}>

        <h2 className="text-xl font-bold">
          Standardized Testing
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Enter your scores if available. Both are optional.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">

          <label className="block">

            <span className="mb-2 block text-sm text-slate-400">
              ACT Composite Score
            </span>

            <input
              type="number"
              min={1}
              max={36}
              value={portfolio.act}
              placeholder="1–36"
              onChange={(e) =>
                updateTestScore("act", e.target.value)
              }
              className={inputStyle}
            />

            {portfolio.act !== "" &&
              Number(portfolio.act) < 1 && (
                <p className="mt-2 text-xs text-red-400">
                  Enter a valid ACT score from 1 to 36.
                </p>
              )}

          </label>

          <label className="block">

            <span className="mb-2 block text-sm text-slate-400">
              SAT Total Score
            </span>

            <input
              type="number"
              min={400}
              max={1600}
              step={10}
              value={portfolio.sat}
              placeholder="400–1600"
              onChange={(e) =>
                updateTestScore("sat", e.target.value)
              }
              className={inputStyle}
            />

            {portfolio.sat !== "" &&
              (Number(portfolio.sat) < 400 ||
                Number(portfolio.sat) % 10 !== 0) && (
                <p className="mt-2 text-xs text-red-400">
                  Enter a valid SAT score from 400 to 1600
                  in increments of 10.
                </p>
              )}

          </label>

        </div>

      </section>

      {/* Skills */}
      <section className={sectionStyle}>

        <div className="flex items-center gap-3">
          <Code2 className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Skills
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Select skills you have experience with.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">

          {allSkills.map((skill) => {
            const selected =
              portfolio.skills.includes(skill);

            return (
              <motion.button
                key={skill}
                whileTap={{ scale: 0.95 }}
                aria-pressed={selected}
                onClick={() => toggleSkill(skill)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                  selected
                    ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 bg-[#080b14] text-slate-400"
                }`}
              >
                {selected && <CheckCircle2 size={15} />}
                {skill}
              </motion.button>
            );
          })}

        </div>

        <div className="mt-5 flex gap-3">

          <input
            aria-label="Custom skill"
            value={customSkill}
            placeholder="Add a custom skill..."
            onChange={(e) =>
              setCustomSkill(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") addCustomSkill();
            }}
            className={inputStyle}
          />

          <button
            onClick={addCustomSkill}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 transition hover:bg-indigo-500"
          >
            <Plus size={18} />
            Add
          </button>

        </div>

      </section>

      {/* Achievements */}
      <section className={sectionStyle}>

        <div className="flex items-center gap-3">
          <Trophy className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Awards & Achievements
          </h2>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">

          <input
            aria-label="Achievement title"
            placeholder="Achievement title"
            value={achievementTitle}
            onChange={(e) =>
              setAchievementTitle(e.target.value)
            }
            className={inputStyle}
          />

          <select
            aria-label="Achievement category"
            value={achievementCategory}
            onChange={(e) =>
              setAchievementCategory(e.target.value)
            }
            className={inputStyle}
          >
            {achievementCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            aria-label="Achievement level"
            value={achievementLevel}
            onChange={(e) =>
              setAchievementLevel(e.target.value)
            }
            className={inputStyle}
          >
            {achievementLevels.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <input
            aria-label="Achievement year"
            placeholder="Year"
            value={achievementYear}
            onChange={(e) =>
              setAchievementYear(e.target.value)
            }
            className={inputStyle}
          />

        </div>

        <button
          onClick={addAchievement}
          disabled={!achievementTitle.trim()}
          className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 transition hover:bg-indigo-500 disabled:opacity-40"
        >
          <Plus size={18} />
          Add Achievement
        </button>

        <div className="mt-6 space-y-3">

          {portfolio.achievements.length === 0 && (
            <p className="py-4 text-center text-sm text-slate-500">
              No achievements added yet.
            </p>
          )}

          {portfolio.achievements.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 rounded-xl bg-[#080b14] p-4"
            >

              <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                <Trophy size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-medium">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {item.level} · {item.category} · {item.year}
                </p>
              </div>

              <button
                aria-label={`Remove ${item.title}`}
                onClick={() =>
                  removeAchievement(item.id)
                }
                className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={18} />
              </button>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Experience */}
      <section className={sectionStyle}>

        <div className="flex items-center gap-3">
          <Briefcase className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Projects & Experience
          </h2>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">

          <input
            aria-label="Experience title"
            placeholder="Project or experience name"
            value={experienceTitle}
            onChange={(e) =>
              setExperienceTitle(e.target.value)
            }
            className={inputStyle}
          />

          <select
            aria-label="Experience category"
            value={experienceCategory}
            onChange={(e) =>
              setExperienceCategory(e.target.value)
            }
            className={inputStyle}
          >
            {experienceCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        <textarea
          aria-label="Experience description"
          placeholder="Describe what you worked on and accomplished..."
          value={experienceDescription}
          onChange={(e) =>
            setExperienceDescription(e.target.value)
          }
          rows={4}
          className={`${inputStyle} mt-3 resize-y`}
        />

        <button
          onClick={addExperience}
          disabled={!experienceTitle.trim()}
          className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 transition hover:bg-indigo-500 disabled:opacity-40"
        >
          <Plus size={18} />
          Add Experience
        </button>

        <div className="mt-6 space-y-3">

          {portfolio.experiences.length === 0 && (
            <p className="py-4 text-center text-sm text-slate-500">
              No experience added yet.
            </p>
          )}

          {portfolio.experiences.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-4 rounded-xl bg-[#080b14] p-4"
            >

              <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                <Briefcase size={20} />
              </div>

              <div className="flex-1">

                <h3 className="font-medium">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-indigo-400">
                  {item.category}
                </p>

                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-400">
                  {item.description}
                </p>

              </div>

              <button
                aria-label={`Remove ${item.title}`}
                onClick={() => removeExperience(item.id)}
                className="rounded-lg p-2 text-slate-500 hover:text-red-400"
              >
                <Trash2 size={18} />
              </button>

            </motion.div>
          ))}

        </div>

      </section>

      {/* Opportunity Preferences */}
      <section className={sectionStyle}>

        <div className="flex items-center gap-3">
          <Target className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Opportunity Preferences
          </h2>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">

          <label className="block">

            <span className="mb-2 block text-sm text-slate-400">
              Preferred Difficulty
            </span>

            <select
              value={portfolio.difficultyPreference}
              onChange={(e) =>
                update(
                  "difficultyPreference",
                  e.target.value
                )
              }
              className={inputStyle}
            >
              {[
                "Any",
                "Accessible",
                "Moderate",
                "Competitive",
                "Highly Competitive",
                "Extremely Competitive",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </label>

          <label className="block">

            <span className="mb-2 block text-sm text-slate-400">
              Program Budget
            </span>

            <select
              value={portfolio.budgetPreference}
              onChange={(e) =>
                update("budgetPreference", e.target.value)
              }
              className={inputStyle}
            >
              {[
                "Any",
                "Free Only",
                "Under $100",
                "Under $500",
                "Under $1000",
                "Financial Aid Available",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

          </label>

        </div>

      </section>

      <div className="mt-8 flex items-center gap-2 text-sm text-emerald-400">
        <CheckCircle2 size={18} />
        {loaded
          ? "Portfolio automatically saved on this device."
          : "Loading portfolio..."}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        All information is optional and currently stored
        locally in your browser. Avoid entering private
        identifiers or confidential information.
      </p>

    </main>
  );
}