export default function Home() {
  const features = [
    {
      icon: "📊",
      title: "Academic Dashboard",
      description: "Track your grades, calculate your GPA, and predict future results.",
    },
    {
      icon: "🎯",
      title: "Opportunity Finder",
      description: "Discover scholarships, research programs, internships, and competitions.",
    },
    {
      icon: "📚",
      title: "Study Center",
      description: "Create flashcards, practice quizzes, and personalized study plans.",
    },
    {
      icon: "📅",
      title: "Student Planner",
      description: "Organize assignments, deadlines, and your daily schedule.",
    },
    {
      icon: "🏆",
      title: "Activity Tracker",
      description: "Track extracurriculars, awards, leadership, and volunteer hours.",
    },
    {
      icon: "🎓",
      title: "College Center",
      description: "Plan your future and organize your college applications.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#080b14] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <h1 className="text-2xl font-bold">
          Student<span className="text-indigo-400">Platform</span>
        </h1>

        <a
          href="#features"
          className="rounded-lg bg-indigo-600 px-5 py-2 font-medium hover:bg-indigo-500"
        >
          Explore
        </a>
      </nav>

      {/* Hero section */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">

        <p className="mb-6 text-sm font-semibold tracking-widest text-indigo-400">
          BUILT FOR STUDENTS
        </p>

        <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
          Your entire academic life.
          <br />
          <span className="text-indigo-400">
            In one place.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-400">
          Manage your grades, discover opportunities, study smarter,
          and build your future with one powerful student platform.
        </p>

        <a
          href="#features"
          className="mt-10 inline-block rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition hover:bg-indigo-500"
        >
          Explore Features →
        </a>

        <p className="mt-4 text-sm text-slate-500">
          Built by a student, for students.
        </p>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-6xl px-6 pb-24"
      >
        <h2 className="mb-3 text-center text-3xl font-bold">
          Everything you need to succeed.
        </h2>

        <p className="mb-12 text-center text-slate-400">
          Less switching between apps. More progress.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-[#111624] p-7 transition hover:-translate-y-1 hover:border-indigo-500"
            >
              <div className="mb-5 text-3xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        StudentPlatform · Currently in development
      </footer>

    </main>
  );
}
