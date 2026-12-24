"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Course = {
  id: number;
  name: string;
  grade: string;
  level: string;
};

const gradePoints: Record<string, number> = {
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

const weights: Record<string, number> = {
  Regular: 0,
  Honors: 0.5,
  AP: 1,
  IB: 1,
};

export default function GPACalculator() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("student-courses");
      if (saved) setCourses(JSON.parse(saved));
    } catch {
      console.error("Could not load saved courses.");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "student-courses",
        JSON.stringify(courses)
      );
    }
  }, [courses, loaded]);

  function addCourse() {
    setCourses((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: "",
        grade: "A",
        level: "Regular",
      },
    ]);
  }

  function removeCourse(id: number) {
    setCourses((previous) =>
      previous.filter((course) => course.id !== id)
    );
  }

  function updateCourse(
    id: number,
    field: "name" | "grade" | "level",
    value: string
  ) {
    setCourses((previous) =>
      previous.map((course) =>
        course.id === id
          ? { ...course, [field]: value }
          : course
      )
    );
  }

  const unweighted = courses.length
    ? courses.reduce(
        (total, course) => total + gradePoints[course.grade],
        0
      ) / courses.length
    : 0;

  const weighted = courses.length
    ? courses.reduce(
        (total, course) =>
          total +
          gradePoints[course.grade] +
          (course.grade === "F" ? 0 : weights[course.level]),
        0
      ) / courses.length
    : 0;

  return (
    <main className="min-h-screen bg-[#080b14] p-8 text-white">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard"
          className="text-indigo-400 hover:text-indigo-300"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="mt-6 text-4xl font-bold">
          GPA Calculator
        </h1>

        <p className="mt-2 text-slate-400">
          Track your classes and calculate your academic performance.
        </p>

        {/* GPA Statistics */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#111624] p-6">
            <p className="text-slate-400">Unweighted GPA</p>
            <p className="mt-3 text-5xl font-bold text-indigo-400">
              {unweighted.toFixed(2)}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Out of 4.0
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111624] p-6">
            <p className="text-slate-400">Weighted GPA</p>
            <p className="mt-3 text-5xl font-bold text-emerald-400">
              {weighted.toFixed(2)}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Includes advanced course weighting
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#111624] p-6">
            <p className="text-slate-400">Total Classes</p>
            <p className="mt-3 text-5xl font-bold">
              {courses.length}
            </p>
          </div>
        </div>

        {/* Class List */}
        <section className="mt-8 rounded-xl border border-white/10 bg-[#111624] p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Your Classes
            </h2>

            <button
              onClick={addCourse}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-medium hover:bg-indigo-500"
            >
              + Add Class
            </button>
          </div>

          {courses.length === 0 && (
            <p className="py-8 text-center text-slate-400">
              No classes yet. Click Add Class to get started.
            </p>
          )}

          <div className="space-y-4">
            {courses.map((course) => (
              <div
                key={course.id}
                className="grid gap-3 rounded-lg bg-[#080b14] p-4 md:grid-cols-4"
              >
                <input
                  placeholder="Class name"
                  value={course.name}
                  onChange={(e) =>
                    updateCourse(course.id, "name", e.target.value)
                  }
                  className="rounded-lg border border-white/10 bg-[#111624] p-3"
                />

                <select
                  value={course.grade}
                  onChange={(e) =>
                    updateCourse(course.id, "grade", e.target.value)
                  }
                  className="rounded-lg border border-white/10 bg-[#111624] p-3"
                >
                  {Object.keys(gradePoints).map((grade) => (
                    <option key={grade}>{grade}</option>
                  ))}
                </select>

                <select
                  value={course.level}
                  onChange={(e) =>
                    updateCourse(course.id, "level", e.target.value)
                  }
                  className="rounded-lg border border-white/10 bg-[#111624] p-3"
                >
                  {Object.keys(weights).map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>

                <button
                  onClick={() => removeCourse(course.id)}
                  className="rounded-lg bg-red-500/10 p-3 text-red-400 hover:bg-red-500/20"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-5 text-sm text-slate-500">
          Classes are saved locally on this browser.
        </p>

      </div>
    </main>
  );
}