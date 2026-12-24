"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const navigation = [
  { name: "Overview", icon: "▦", href: "/dashboard" },
  { name: "Grades & GPA", icon: "📊", href: "/dashboard/gpa" },
  { name: "Grade Predictor", icon: "🎯", href: "/dashboard/predictor" },
  { name: "Opportunities", icon: "🔍", href: "/dashboard/opportunities" },
  { name: "Study Center", icon: "📚", href: "" },
  { name: "Planner", icon: "📅", href: "" },
  { name: "Extracurriculars", icon: "🏆", href: "" },
  { name: "College Center", icon: "🎓", href: "" },
{ name: "Academic Portfolio", icon: "📁", href: "/dashboard/portfolio" },
{ name: "Settings", icon: "⚙", href: "" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#080b14] text-white">

      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-[#111624] p-5">

        <Link href="/" className="mb-10 text-xl font-bold">
          Student<span className="text-indigo-400">Platform</span>
        </Link>

        <p className="mb-4 px-3 text-xs font-semibold tracking-widest text-slate-500">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {navigation.map((item) =>
            item.href ? (
              <Link
                key={item.name}
                href={item.href}
                className="relative block"
              >
                {pathname === item.href && (
                  <motion.div
                    layoutId="active-navigation"
                    className="absolute inset-0 rounded-xl bg-indigo-600"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <div
                  className={`relative flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                    pathname === item.href
                      ? "text-white"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              </Link>
            ) : (
              <button
                key={item.name}
                disabled
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-500"
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            )
          )}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="font-medium">Student Workspace</p>
          <p className="mt-1 text-xs text-slate-500">
            Early Development • v0.1
          </p>
        </div>

      </aside>

      <div className="min-w-0 flex-1">
        {children}
      </div>

    </div>
  );
}