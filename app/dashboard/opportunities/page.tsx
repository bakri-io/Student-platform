"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";

import {
  Search,
  Bookmark,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Target,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Clock,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  User,
  Trophy,
} from "lucide-react";

import {
  opportunities,
  difficultyLabels,
} from "./data";

import {
  calculateMatch,
  type StudentProfile,
} from "./matching";

import {
  defaultPortfolio,
  type AcademicPortfolio,
  type Course,
} from "../portfolio/types";

const defaultProfile: StudentProfile = {
  grade: "",
  state: "",
  career: "",
  interests: [],
  opportunityTypes: [],
  format: "Any",
};

const categories = [
  "All",
  "Research",
  "Scholarship",
  "Competition",
  "Summer Program",
  "College Preparation",
];

const subjects = [
  "All Subjects",
  ...Array.from(
    new Set(opportunities.flatMap((item) => item.subjects))
  ).sort(),
];

const selectStyle =
  "rounded-xl border border-white/10 bg-[#080b14] p-3 text-sm text-white outline-none focus:border-indigo-500";

export default function OpportunityFinder() {
  const [profile, setProfile] =
    useState<StudentProfile>(defaultProfile);

  const [portfolio, setPortfolio] =
    useState<AcademicPortfolio>(defaultPortfolio);

  const [courses, setCourses] = useState<Course[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number[]>([]);

  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [subject, setSubject] = useState("All Subjects");
  const [difficulty, setDifficulty] = useState("Any");
  const [format, setFormat] = useState("Any");
  const [sort, setSort] = useState("match");
  const [view, setView] = useState("All");

  useEffect(() => {
    try {
      const storedProfile =
        localStorage.getItem("student-profile");

      const storedPortfolio =
        localStorage.getItem("academic-portfolio");

      const storedCourses =
        localStorage.getItem("student-courses");

      const storedSaved =
        localStorage.getItem("saved-opportunities");

      if (storedProfile) {
        setProfile({
          ...defaultProfile,
          ...JSON.parse(storedProfile),
        });
      }

      if (storedPortfolio) {
        setPortfolio({
          ...defaultPortfolio,
          ...JSON.parse(storedPortfolio),
        });
      }

      if (storedCourses) {
        setCourses(JSON.parse(storedCourses));
      }

      if (storedSaved) {
        setSaved(JSON.parse(storedSaved));
      }
    } catch {
      console.error("Unable to load student information.");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "saved-opportunities",
        JSON.stringify(saved)
      );
    }
  }, [saved, loaded]);

  function toggleSave(id: number) {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleExpanded(id: number) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  const ranked = opportunities.map((item) => {
    const match = calculateMatch(
      item,
      profile,
      portfolio,
      courses
    );

    const grade = Number(profile.grade);

    const futureGrade =
      profile.grade &&
      Number.isInteger(grade) &&
      item.eligibleGrades
        ? item.eligibleGrades
            .filter((value) => value > grade)
            .sort((a, b) => a - b)[0]
        : undefined;

    const isFuture =
      futureGrade !== undefined &&
      match.eligibilityConflict;

    return {
      ...item,
      match,
      futureGrade,
      isFuture,
    };
  });

  const recommended = ranked.filter(
    (item) =>
      item.match.personalized &&
      item.match.score >= 60 &&
      !item.match.eligibilityConflict
  );

  const future = ranked.filter(
    (item) => item.isFuture
  );

  const filtered = ranked
    .filter((item) => {
      const text = [
        item.name,
        item.organization,
        item.description,
        ...item.subjects,
      ]
        .join(" ")
        .toLowerCase();

      return (
        text.includes(search.trim().toLowerCase()) &&
        (category === "All" ||
          item.category === category) &&
        (subject === "All Subjects" ||
          item.subjects.includes(subject)) &&
        (difficulty === "Any" ||
          item.match.difficulty === difficulty) &&
        (format === "Any" ||
          item.format === format) &&
        (view !== "Saved" ||
          saved.includes(item.id)) &&
        (view !== "Recommended" ||
          (item.match.personalized &&
            item.match.score >= 60 &&
            !item.match.eligibilityConflict)) &&
        (view !== "Future" || item.isFuture)
      );
    })
    .sort((a, b) => {
      if (sort === "match") {
        return (
          Number(a.match.eligibilityConflict) -
            Number(b.match.eligibilityConflict) ||
          b.match.score - a.match.score
        );
      }

      if (sort === "difficulty-low") {
        return (a.difficulty ?? 6) - (b.difficulty ?? 6);
      }

      if (sort === "difficulty-high") {
        return (b.difficulty ?? 0) - (a.difficulty ?? 0);
      }

      if (sort === "skills") {
        return (
          (b.match.skillCoverage ?? -1) -
          (a.match.skillCoverage ?? -1)
        );
      }

      return a.name.localeCompare(b.name);
    });

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSubject("All Subjects");
    setDifficulty("Any");
    setFormat("Any");
    setView("All");
    setSort("match");
  }

  return (
    <main className="p-8">

      {/* Header */}

      <p className="text-sm font-semibold tracking-widest text-indigo-400">
        DISCOVER YOUR FUTURE
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Opportunity Finder
      </h1>

      <p className="mt-2 text-slate-400">
        Discover opportunities based on your interests,
        academic record, skills, and goals.
      </p>

      {/* Personalization Banner */}

      <section className="mt-8 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 to-[#111624] p-6">

        <div className="flex flex-wrap items-center gap-4">

          <div className="rounded-2xl bg-indigo-500/20 p-4 text-indigo-300">
            <Sparkles size={30} />
          </div>

          <div className="flex-1">

            <h2 className="text-xl font-bold">
              Your Personalized Discovery Engine
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Recommendations use your preferences,
              academic portfolio, and listed program
              requirements.
            </p>

          </div>

          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm hover:border-indigo-500"
          >
            <User size={17} />
            Edit Profile
          </Link>

          <Link
            href="/dashboard/portfolio"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm hover:bg-indigo-500"
          >
            <GraduationCap size={17} />
            Academic Portfolio
          </Link>

        </div>

      </section>

      {/* Statistics */}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {[
          {
            label: "Available",
            value: opportunities.length,
            icon: Search,
            tab: "All",
          },
          {
            label: "Recommended",
            value: recommended.length,
            icon: Sparkles,
            tab: "Recommended",
          },
          {
            label: "Potential Future",
            value: future.length,
            icon: Clock,
            tab: "Future",
          },
          {
            label: "Saved",
            value: saved.length,
            icon: Bookmark,
            tab: "Saved",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <motion.button
              key={item.label}
              whileHover={{ y: -3 }}
              onClick={() => {
                resetFilters();
                setView(item.tab);
              }}
              className={`rounded-2xl border bg-[#111624] p-5 text-left transition ${
                view === item.tab
                  ? "border-indigo-500"
                  : "border-white/10"
              }`}
            >

              <Icon
                size={21}
                className="mb-3 text-indigo-400"
              />

              <p className="text-sm text-slate-400">
                {item.label}
              </p>

              <p className="mt-2 text-3xl font-bold">
                {item.value}
              </p>

            </motion.button>
          );
        })}

      </div>

      {/* Search and Filters */}

      <section className="mt-6 rounded-2xl border border-white/10 bg-[#111624] p-5">

        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080b14] p-3">

          <Search
            size={20}
            className="text-slate-400"
          />

          <input
            aria-label="Search opportunities"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search opportunities..."
            className="w-full bg-transparent outline-none"
          />

        </div>

        <div className="mt-5 flex flex-wrap gap-2">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-xl px-4 py-2 text-sm transition ${
                category === item
                  ? "bg-indigo-600 text-white"
                  : "bg-[#080b14] text-slate-400"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">

          <SlidersHorizontal
            size={18}
            className="text-slate-400"
          />

          <select
            aria-label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={selectStyle}
          >
            {subjects.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            aria-label="Difficulty"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value)
            }
            className={selectStyle}
          >
            <option value="Any">Any Difficulty</option>

            {Object.values(difficultyLabels).map(
              (item) => (
                <option key={item}>{item}</option>
              )
            )}
          </select>

          <select
            aria-label="Program format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className={selectStyle}
          >
            <option value="Any">Any Format</option>
            <option>Virtual</option>
            <option>In Person</option>
            <option>Hybrid</option>
            <option>Varies</option>
          </select>

          <button
            onClick={resetFilters}
            className="text-sm text-indigo-400"
          >
            Reset Filters
          </button>

        </div>

      </section>

      {/* Navigation and Sorting */}

      <div className="my-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex flex-wrap gap-2">

          {["All", "Recommended", "Future", "Saved"].map(
            (item) => (
              <button
                key={item}
                onClick={() => setView(item)}
                className={`rounded-xl px-4 py-2 text-sm ${
                  view === item
                    ? "bg-indigo-600"
                    : "bg-[#111624] text-slate-400"
                }`}
              >
                {item}
              </button>
            )
          )}

        </div>

        <select
          aria-label="Sort results"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={selectStyle}
        >
          <option value="match">Best Match</option>
          <option value="difficulty-low">
            Difficulty: Low to High
          </option>
          <option value="difficulty-high">
            Difficulty: High to Low
          </option>
          <option value="skills">
            Relevant Skill Coverage
          </option>
          <option value="alphabetical">
            Alphabetical
          </option>
        </select>

      </div>

      <p className="mb-5 text-sm text-slate-400">
        Showing {filtered.length} opportunities
      </p>

      {/* Opportunity Cards */}

      <div className="grid items-start gap-5 xl:grid-cols-2">

        {filtered.map((item, index) => {
          const match = item.match;
          const isExpanded = expanded.includes(item.id);

          return (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: Math.min(index * 0.04, 0.2),
              }}
              className="rounded-2xl border border-white/10 bg-[#111624] p-6 transition-colors hover:border-indigo-500/50"
            >

              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                  <GraduationCap size={24} />
                </div>

                <button
                  aria-label={
                    saved.includes(item.id)
                      ? "Remove bookmark"
                      : "Save opportunity"
                  }
                  aria-pressed={saved.includes(item.id)}
                  onClick={() => toggleSave(item.id)}
                  className="rounded-xl p-2 hover:bg-white/5"
                >
                  <Bookmark
                    size={22}
                    className={
                      saved.includes(item.id)
                        ? "fill-indigo-400 text-indigo-400"
                        : "text-slate-400"
                    }
                  />
                </button>

              </div>

              <p className="mt-5 text-xs font-medium text-indigo-400">
                {item.category.toUpperCase()}
              </p>

              <h2 className="mt-2 text-xl font-bold">
                {item.name}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {item.organization}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>

              {/* Personal Fit */}

              {match.personalized && (
                <div className="mt-5 rounded-xl bg-[#080b14] p-4">

                  <div className="flex items-center justify-between">

                    <span className="flex items-center gap-2 text-sm text-slate-400">
                      <Sparkles size={16} />
                      Personal Fit
                    </span>

                    <span className="font-bold text-indigo-400">
                      {match.score}%
                    </span>

                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${match.score}%`,
                      }}
                      className="h-full rounded-full bg-indigo-500"
                    />

                  </div>

                </div>
              )}

              {/* Difficulty */}

              <div className="mt-4 rounded-xl bg-[#080b14] p-4">

                <div className="flex items-center justify-between">

                  <span className="flex items-center gap-2 text-sm text-slate-400">
                    <Target size={16} />
                    Estimated Difficulty
                  </span>

                  <span className="text-sm font-semibold">
                    {match.difficulty}
                  </span>

                </div>

                {item.difficulty !== null && (
                  <div className="mt-3 flex gap-1.5">

                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`h-2 flex-1 rounded-full ${
                          level <= item.difficulty!
                            ? "bg-indigo-500"
                            : "bg-white/5"
                        }`}
                      />
                    ))}

                  </div>
                )}

              </div>

              {/* Eligibility */}

              <div className="mt-4 rounded-xl border border-white/5 bg-[#080b14] p-4">

                <div className="flex items-center gap-2 text-sm text-amber-400">

                  <AlertCircle size={16} />

                  {item.isFuture
                    ? "Potential Future Opportunity"
                    : match.eligibility}

                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-400">

                  {item.isFuture
                    ? `Listed requirements suggest applying in grade ${item.futureGrade}. Verify official requirements.`
                    : match.eligibilityConflict
                      ? "Your profile may not meet a listed requirement."
                      : "Review the official program requirements before applying."}

                </p>

              </div>

              {/* Skill Coverage */}

              {match.skillCoverage !== null && (
                <div className="mt-4 rounded-xl bg-[#080b14] p-4">

                  <div className="flex items-center justify-between">

                    <span className="flex items-center gap-2 text-sm text-slate-400">
                      <BookOpen size={16} />
                      Suggested Skill Coverage
                    </span>

                    <span className="font-bold text-indigo-400">
                      {match.skillCoverage}%
                    </span>

                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${match.skillCoverage}%`,
                      }}
                      className="h-full rounded-full bg-indigo-500"
                    />

                  </div>

                </div>
              )}

              {/* Program Details */}

              <div className="mt-4 grid grid-cols-2 gap-3">

                {[
                  ["Format", item.format],
                  [
                    "Cost",
                    item.cost === null
                      ? "Not verified"
                      : item.cost === 0
                        ? "Free"
                        : `$${item.cost}`,
                  ],
                  [
                    "Grade Levels",
                    item.eligibleGrades?.join(", ") ??
                      "Check website",
                  ],
                  [
                    "Deadline",
                    item.deadline ?? "Check website",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg bg-[#080b14] p-3"
                  >
                    <p className="text-xs text-slate-500">
                      {label}
                    </p>

                    <p className="mt-1 text-sm">
                      {value}
                    </p>
                  </div>
                ))}

              </div>

              {/* Expandable Analysis */}

              <button
                aria-expanded={isExpanded}
                onClick={() => toggleExpanded(item.id)}
                className="mt-5 flex w-full items-center justify-between rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm text-indigo-300 hover:bg-indigo-500/10"
              >
                <span className="flex items-center gap-2">
                  <Sparkles size={17} />
                  View Personalized Analysis
                </span>

                {isExpanded
                  ? <ChevronUp size={18} />
                  : <ChevronDown size={18} />}
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-4"
                >

                  {/* Reasons */}

                  <div className="rounded-xl bg-[#080b14] p-4">

                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2
                        size={17}
                        className="text-indigo-400"
                      />
                      Relevant Strengths
                    </h3>

                    {match.reasons.length === 0 && (
                      <p className="mt-3 text-sm text-slate-500">
                        Add more profile information to
                        identify relevant strengths.
                      </p>
                    )}

                    {match.reasons.map((reason) => (
                      <p
                        key={reason}
                        className="mt-3 text-sm leading-relaxed text-slate-400"
                      >
                        • {reason}
                      </p>
                    ))}

                  </div>

                  {/* Academic Context */}

                  <div className="rounded-xl bg-[#080b14] p-4">

                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <GraduationCap
                        size={17}
                        className="text-indigo-400"
                      />
                      Academic Context
                    </h3>

                    {match.academicContext.length === 0 && (
                      <p className="mt-3 text-sm text-slate-500">
                        No academic information entered.
                      </p>
                    )}

                    {match.academicContext.map((item) => (
                      <p
                        key={item}
                        className="mt-3 text-sm text-slate-400"
                      >
                        • {item}
                      </p>
                    ))}

                    <p className="mt-4 text-xs text-slate-500">
                      These are your recorded academic
                      details, not a competitiveness rating.
                    </p>

                  </div>

                  {/* Achievements and Experience */}

                  <div className="rounded-xl bg-[#080b14] p-4">

                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Trophy
                        size={17}
                        className="text-indigo-400"
                      />
                      Relevant Experience
                    </h3>

                    {match.relevantAchievements.map(
                      (achievement) => (
                        <p
                          key={achievement.id}
                          className="mt-3 text-sm text-slate-400"
                        >
                          • {achievement.title} —{" "}
                          {achievement.level}
                        </p>
                      )
                    )}

                    {match.relevantExperiences.map(
                      (experience) => (
                        <p
                          key={experience.id}
                          className="mt-3 text-sm text-slate-400"
                        >
                          • {experience.title}
                        </p>
                      )
                    )}

                    {match.relevantAchievements.length === 0 &&
                      match.relevantExperiences.length === 0 && (
                        <p className="mt-3 text-sm text-slate-500">
                          No direct experience matches found.
                        </p>
                      )}

                  </div>

                  {/* Preparation Roadmap */}

                  <div className="rounded-xl bg-[#080b14] p-4">

                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Target
                        size={17}
                        className="text-indigo-400"
                      />
                      Suggested Preparation
                    </h3>

                    <div className="mt-4 space-y-3">

                      {item.recommendedSkills.map(
                        (skill) => (
                          <div
                            key={skill}
                            className="flex items-center gap-3 text-sm"
                          >

                            {match.matchingSkills.includes(
                              skill
                            ) ? (
                              <CheckCircle2
                                size={17}
                                className="shrink-0 text-emerald-400"
                              />
                            ) : (
                              <div className="h-4 w-4 shrink-0 rounded-full border border-slate-600" />
                            )}

                            <span className="text-slate-400">
                              {skill}
                            </span>

                          </div>
                        )
                      )}

                    </div>

                    {match.improvements.map((item) => (
                      <p
                        key={item}
                        className="mt-4 text-sm leading-relaxed text-slate-400"
                      >
                        {item}
                      </p>
                    ))}

                    <Link
                      href="/dashboard/portfolio"
                      className="mt-4 inline-block text-sm text-indigo-400"
                    >
                      Update Academic Portfolio →
                    </Link>

                  </div>

                  {/* Requirements and Warnings */}

                  <div className="rounded-xl border border-amber-500/10 bg-amber-500/5 p-4">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-400">
                      <AlertCircle size={17} />
                      Requirements to Verify
                    </h3>

                    {[
                      ...match.warnings,
                      ...item.eligibilityNotes,
                    ].map((warning, index) => (
                      <p
                        key={index}
                        className="mt-3 text-sm leading-relaxed text-slate-400"
                      >
                        • {warning}
                      </p>
                    ))}

                  </div>

                </motion.div>
              )}

              {/* Official Website */}

              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-between rounded-xl border border-white/10 p-4 text-sm transition hover:bg-indigo-600"
              >
                Visit Official Website
                <ExternalLink size={17} />
              </a>

            </motion.article>
          );
        })}

      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#111624] p-12 text-center">

          <Search
            size={32}
            className="mx-auto text-slate-500"
          />

          <h3 className="mt-4 text-lg font-semibold">
            No matching opportunities
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Try changing your filters or updating your
            student profile.
          </p>

          <button
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm"
          >
            Reset Filters
          </button>

        </div>
      )}

      <p className="mt-8 text-xs leading-relaxed text-slate-500">
        Personal fit and skill coverage are not admission
        probabilities. Difficulty ratings are provisional.
        Program requirements, costs, and deadlines must
        be verified through official sources.
      </p>

    </main>
  );
}