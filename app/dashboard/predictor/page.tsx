"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

export default function GradePredictor() {
  const [current, setCurrent] = useState(87);
  const [target, setTarget] = useState(90);
  const [weight, setWeight] = useState(30);

  const required =
    (target - current * (1 - weight / 100)) /
    (weight / 100);

  const maximumGrade =
    current * (1 - weight / 100) + weight;

  const chartData = Array.from(
    { length: 21 },
    (_, index) => {
      const score = index * 5;

      return {
        score,
        finalGrade: Number(
          (
            current * (1 - weight / 100) +
            score * (weight / 100)
          ).toFixed(2)
        ),
      };
    }
  );

  const fields = [
    {
      label: "Current Grade",
      description: "Your current percentage in the class.",
      value: current,
      setter: setCurrent,
      min: 0,
    },
    {
      label: "Target Grade",
      description: "The final grade you want to achieve.",
      value: target,
      setter: setTarget,
      min: 0,
    },
    {
      label: "Assessment Weight",
      description: "Percentage of your final grade remaining.",
      value: weight,
      setter: setWeight,
      min: 1,
    },
  ];

  return (
    <main className="p-8">

      <p className="text-sm font-semibold tracking-widest text-indigo-400">
        ACADEMIC TOOLS
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Grade Predictor
      </h1>

      <p className="mt-2 text-slate-400">
        Know exactly what score you need to reach your academic goals.
      </p>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">

        {/* Input Panel */}
        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">

          <h2 className="mb-8 text-xl font-bold">
            Grade Information
          </h2>

          <div className="space-y-8">
            {fields.map((field) => (
              <div key={field.label}>

                <div className="flex items-center justify-between">
                  <label className="font-medium">
                    {field.label}
                  </label>

                  <div className="flex items-center gap-1">
                    <input
                      aria-label={field.label}
                      type="number"
                      min={field.min}
                      max={100}
                      value={field.value}
                      onChange={(e) =>
                        field.setter(
                          Math.min(
                            100,
                            Math.max(
                              field.min,
                              Number(e.target.value)
                            )
                          )
                        )
                      }
                      className="w-20 rounded-lg border border-white/10 bg-[#080b14] p-2 text-center font-bold text-indigo-400"
                    />
                    <span>%</span>
                  </div>
                </div>

                <input
                  aria-label={field.label + " slider"}
                  type="range"
                  min={field.min}
                  max={100}
                  value={field.value}
                  onChange={(e) =>
                    field.setter(Number(e.target.value))
                  }
                  className="mt-4 w-full cursor-pointer accent-indigo-500"
                />

                <p className="mt-2 text-sm text-slate-500">
                  {field.description}
                </p>

              </div>
            ))}
          </div>

        </section>

        {/* Results Panel */}
        <section className="rounded-2xl border border-white/10 bg-[#111624] p-6">

          <h2 className="text-xl font-bold">
            Your Results
          </h2>

          <div className="py-10 text-center">

            <p className="text-slate-400">
              Required Assessment Score
            </p>

            <motion.p
              key={required.toFixed(2)}
              initial={{ opacity: 0.5, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`mt-4 text-7xl font-bold ${
                required > 100
                  ? "text-red-400"
                  : "text-indigo-400"
              }`}
            >
              {Math.max(0, required).toFixed(2)}%
            </motion.p>

            <p className="mt-5 text-slate-400">
              {required > 100
                ? "Your target is not achievable through this assessment alone."
                : required <= 0
                ? "Your target is already secured."
                : "This is the minimum score you need."}
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-xl bg-[#080b14] p-5">
              <p className="text-sm text-slate-400">
                Maximum Final Grade
              </p>
              <p className="mt-2 text-3xl font-bold">
                {maximumGrade.toFixed(2)}%
              </p>
            </div>

            <div className="rounded-xl bg-[#080b14] p-5">
              <p className="text-sm text-slate-400">
                Target Grade
              </p>
              <p className="mt-2 text-3xl font-bold">
                {target}%
              </p>
            </div>

          </div>

        </section>

      </div>

      {/* Graph */}
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#111624] p-6">

        <h2 className="text-xl font-bold">
          Projected Final Grade
        </h2>

        <p className="mb-6 mt-2 text-sm text-slate-400">
          See how different assessment scores affect your final grade.
        </p>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>

              <CartesianGrid
                stroke="#ffffff10"
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="score"
                stroke="#94a3b8"
                unit="%"
              />

              <YAxis
                domain={[0, 100]}
                stroke="#94a3b8"
                unit="%"
              />

              <Tooltip
                contentStyle={{
                  background: "#080b14",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                  color: "#ffffff",
                }}
                formatter={(value) => [
                  `${value}%`,
                  "Final Grade",
                ]}
              />

              <ReferenceLine
                y={target}
                stroke="#34d399"
                strokeDasharray="5 5"
                label={{
                  value: "Target",
                  fill: "#34d399",
                }}
              />

              <Line
                type="monotone"
                dataKey="finalGrade"
                stroke="#818cf8"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-4 text-center text-sm text-slate-500">
          Assessment score (%) — horizontal axis
        </p>

      </section>

    </main>
  );
}