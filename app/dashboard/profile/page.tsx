"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  User,
  GraduationCap,
  Target,
  BookOpen,
  CheckCircle2,
  MapPin,
  Compass,
} from "lucide-react";

const interests = [
  "Computer Science",
  "Mathematics",
  "Engineering",
  "Science",
  "STEM",
  "Business",
  "Medicine",
  "Research",
  "Leadership",
  "Community Service",
  "Arts",
  "Humanities",
  "Academics",
  "College Admissions",
];

const opportunityTypes = [
  "Research",
  "Scholarship",
  "Competition",
  "Summer Program",
  "College Preparation",
];

type Profile = {
  grade: string;
  state: string;
  career: string;
  interests: string[];
  opportunityTypes: string[];
  format: string;
};

const defaultProfile: Profile = {
  grade: "",
  state: "",
  career: "",
  interests: [],
  opportunityTypes: [],
  format: "Any",
};

export default function ProfilePage() {
  const [profile, setProfile] =
    useState<Profile>(defaultProfile);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("student-profile");

      if (stored) {
        setProfile({
          ...defaultProfile,
          ...JSON.parse(stored),
        });
      }
    } catch {
      console.error("Unable to load profile.");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "student-profile",
        JSON.stringify(profile)
      );
    }
  }, [profile, loaded]);

  function update<K extends keyof Profile>(
    key: K,
    value: Profile[K]
  ) {
    setProfile((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function toggle(
    key: "interests" | "opportunityTypes",
    value: string
  ) {
    setProfile((previous) => ({
      ...previous,
      [key]: previous[key].includes(value)
        ? previous[key].filter((item) => item !== value)
        : [...previous[key], value],
    }));
  }

  const completion = Math.round(
    ([
      profile.grade !== "",
      profile.state.trim() !== "",
      profile.career.trim() !== "",
      profile.interests.length > 0,
      profile.opportunityTypes.length > 0,
    ].filter(Boolean).length / 5) * 100
  );

  const inputStyle =
    "mt-3 w-full rounded-xl border border-white/10 bg-[#080b14] p-3 text-white outline-none focus:border-indigo-500";

  return (
    <main className="p-8">

      <p className="text-sm font-semibold tracking-widest text-indigo-400">
        PERSONALIZE YOUR EXPERIENCE
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Student Profile
      </h1>

      <p className="mt-2 text-slate-400">
        Build an academic experience around your goals.
      </p>

      {/* Profile Completion */}
      <section className="mt-8 rounded-2xl border border-indigo-500/20 bg-[#111624] p-6">

        <div className="flex items-center gap-5">

          <div className="rounded-2xl bg-indigo-500/10 p-5 text-indigo-400">
            <User size={36} />
          </div>

          <div className="flex-1">

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Profile Completion
              </h2>

              <span className="font-bold text-indigo-400">
                {completion}%
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#080b14]">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 0.4 }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-400"
              />

            </div>

            <p className="mt-3 text-sm text-slate-400">
              Complete your profile for more relevant recommendations.
            </p>

          </div>

        </div>

      </section>

      {/* Academic Information */}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">

        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">

          <div className="flex items-center gap-3">
            <GraduationCap className="text-indigo-400" />
            <h2 className="text-xl font-bold">
              Academic Information
            </h2>
          </div>

          <label className="mt-6 block text-sm text-slate-400">
            Current Grade Level

            <select
              value={profile.grade}
              onChange={(e) =>
                update("grade", e.target.value)
              }
              className={inputStyle}
            >
              <option value="">Select your grade</option>
              <option value="8">8th Grade</option>
              <option value="9">9th Grade - Freshman</option>
              <option value="10">10th Grade - Sophomore</option>
              <option value="11">11th Grade - Junior</option>
              <option value="12">12th Grade - Senior</option>
              <option value="College">College Student</option>
            </select>
          </label>

          <label className="mt-6 block text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <MapPin size={15} />
              State or Region
            </span>

            <input
              value={profile.state}
              onChange={(e) =>
                update("state", e.target.value)
              }
              placeholder="Example: Wisconsin"
              className={inputStyle}
            />
          </label>

        </section>

        {/* Career Goals */}
        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">

          <div className="flex items-center gap-3">
            <Target className="text-indigo-400" />
            <h2 className="text-xl font-bold">
              Career Goals
            </h2>
          </div>

          <label className="mt-6 block text-sm text-slate-400">
            What career are you interested in?

            <input
              value={profile.career}
              onChange={(e) =>
                update("career", e.target.value)
              }
              placeholder="Example: Software Engineer"
              className={inputStyle}
            />
          </label>

          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            You do not need to have your future figured out.
            Enter a career you are interested in exploring.
          </p>

        </section>

      </div>

      {/* Interests */}
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#111624] p-6">

        <div className="flex items-center gap-3">
          <BookOpen className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Academic Interests
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Select all subjects that interest you.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          {interests.map((item) => {
            const selected =
              profile.interests.includes(item);

            return (
              <motion.button
                key={item}
                whileTap={{ scale: 0.95 }}
                aria-pressed={selected}
                onClick={() => toggle("interests", item)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                  selected
                    ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 bg-[#080b14] text-slate-400 hover:border-indigo-500/50"
                }`}
              >
                {selected && <CheckCircle2 size={16} />}
                {item}
              </motion.button>
            );
          })}

        </div>

      </section>

      {/* Opportunity Preferences */}
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#111624] p-6">

        <div className="flex items-center gap-3">
          <Compass className="text-indigo-400" />
          <h2 className="text-xl font-bold">
            Opportunity Preferences
          </h2>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          What types of opportunities are you looking for?
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          {opportunityTypes.map((item) => {
            const selected =
              profile.opportunityTypes.includes(item);

            return (
              <motion.button
                key={item}
                whileTap={{ scale: 0.95 }}
                aria-pressed={selected}
                onClick={() =>
                  toggle("opportunityTypes", item)
                }
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                  selected
                    ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                    : "border-white/10 bg-[#080b14] text-slate-400 hover:border-indigo-500/50"
                }`}
              >
                {selected && <CheckCircle2 size={16} />}
                {item}
              </motion.button>
            );
          })}

        </div>

        <h3 className="mt-8 font-medium">
          Preferred Format
        </h3>

        <div className="mt-4 flex flex-wrap gap-3">

          {["Any", "Virtual", "In Person", "Hybrid"].map(
            (item) => (
              <button
                key={item}
                aria-pressed={profile.format === item}
                onClick={() => update("format", item)}
                className={`rounded-xl px-5 py-3 text-sm transition ${
                  profile.format === item
                    ? "bg-indigo-600 text-white"
                    : "bg-[#080b14] text-slate-400"
                }`}
              >
                {item}
              </button>
            )
          )}

        </div>

      </section>

      <div className="mt-8 flex items-center gap-2 text-sm text-emerald-400">
        <CheckCircle2 size={18} />
        {loaded
          ? "Your profile automatically saves on this device."
          : "Loading your profile..."}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Profile information is currently stored locally in
        your browser. All fields are optional.
      </p>

    </main>
  );
}