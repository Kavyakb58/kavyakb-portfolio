import {
  BookOpen,
  FileText,
  FolderGit2,
  Wrench,
  ScrollText,
  PlayCircle,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Roadmaps",
    description:
      "Step-by-step QA learning paths from beginner to advanced.",
    icon: BookOpen,
    color: "from-violet-500 to-indigo-600",
    button: "View Roadmaps",
  },
  {
    title: "Templates",
    description:
      "Ready-to-use Test Plans, RTM, Test Cases and Bug Reports.",
    icon: FileText,
    color: "from-blue-500 to-cyan-500",
    button: "View Templates",
  },
  {
    title: "Practice Projects",
    description:
      "Real-world projects to improve your testing skills.",
    icon: FolderGit2,
    color: "from-emerald-500 to-green-500",
    button: "View Projects",
  },
  {
    title: "QA Tools",
    description:
      "Useful tools every Software Tester should know.",
    icon: Wrench,
    color: "from-orange-500 to-amber-500",
    button: "Explore Tools",
  },
  {
    title: "Cheat Sheets",
    description:
      "Quick reference guides for interviews and daily work.",
    icon: ScrollText,
    color: "from-pink-500 to-rose-500",
    button: "View Cheat Sheets",
  },
  {
    title: "Tutorials & Videos",
    description:
      "Curated YouTube tutorials and learning playlists.",
    icon: PlayCircle,
    color: "from-cyan-500 to-sky-500",
    button: "Watch Videos",
  },
];

export default function CategoryGrid() {
  return (
    <section className="bg-gradient-to-b from-white to-indigo-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Browse Resources
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Everything you need to learn, practice, and grow as a Software Tester.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-white/50 bg-white/70 p-8 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Icon */}

                <div
                  className={`inline-flex rounded-2xl bg-gradient-to-r ${item.color} p-4 shadow-lg`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Title */}

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                {/* Button */}

                <button className="mt-8 inline-flex items-center gap-2 font-semibold text-indigo-600 transition group-hover:gap-3">
                  {item.button}

                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}