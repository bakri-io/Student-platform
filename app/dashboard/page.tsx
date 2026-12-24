"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

const gradePoints: Record<string, number> = {
  "A+": 4, A: 4, "A-": 3.7,
  "B+": 3.3, B: 3, "B-": 2.7,
  "C+": 2.3, C: 2, "C-": 1.7,
  "D+": 1.3, D: 1, "D-": 0.7,
  F: 0,
};

type Course = {
  id: number;
  name: string;
  grade: string;
  level: string;
};

export default function Dashboard() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("student-courses");
      if (saved) setCourses(JSON.parse(saved));
    } catch {
      console.error("Could not load classes.");
    }
  }, []);

  const gpa = courses.length
    ? (
        courses.reduce(
          (total, course) => total + gradePoints[course.grade],
          0
        ) / courses.length
      ).toFixed(2)
    : "—";

  const stats = [
    { label: "Current GPA", value: gpa },
    { label: "Active Classes", value: courses.length },
    { label: "Upcoming Deadlines", value: 0 },
    { label: "Saved Opportunities", value: 0 },
  ];

  return (
    <main className="p-8">

      <p className="text-sm text-indigo-400">
        YOUR ACADEMIC WORKSPACE
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Welcome back!
      </h1>

      <p className="mt-2 text-slate-400">
        Here's an overview of your academic progress.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/10 bg-[#111624] p-6"
          >
            <p className="text-sm text-slate-400">
              {stat.label}
            </p>
            <p className="mt-3 text-4xl font-bold">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">
          <h2 className="text-xl font-bold">Your Classes</h2>

          {courses.length === 0 ? (
            <p className="mt-5 text-slate-400">
              You haven't added any classes yet.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex items-center justify-between rounded-xl bg-[#080b14] p-4"
                >
                  <div>
                    <p className="font-medium">
                      {course.name || "Unnamed Class"}
                    </p>
                    <p className="text-sm text-slate-500">
                      {course.level}
                    </p>
                  </div>

                  <span className="rounded-lg bg-indigo-500/10 px-4 py-2 font-bold text-indigo-400">
                    {course.grade}
                  </span>
                </div>
              ))}
            </div>
          )}

          <Link
            href="/dashboard/gpa"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-medium transition hover:scale-105 hover:bg-indigo-500"
          >
            Manage Classes
          </Link>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">
          <h2 className="text-xl font-bold">
            Recommended Opportunities
          </h2>

          <p className="mt-5 text-slate-400">
            Your personalized scholarships, research programs,
            and competitions will appear here.
          </p>
        </section>

      </div>
    </main>
  );
}