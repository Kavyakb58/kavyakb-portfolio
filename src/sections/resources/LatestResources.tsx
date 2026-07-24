import {
  FileText,
  Download,
  Eye,
  ArrowUpRight,
} from "lucide-react";

const resources = [
  {
    title: "Manual Testing Roadmap",
    category: "Roadmap",
    level: "Beginner",
    color: "from-indigo-500 to-violet-600",
  },
  {
    title: "API Testing Checklist",
    category: "Checklist",
    level: "Intermediate",
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Jira Bug Report Template",
    category: "Template",
    level: "All Levels",
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "RTM Template",
    category: "Template",
    level: "Beginner",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "HTTP Status Codes",
    category: "Cheat Sheet",
    level: "All Levels",
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Selenium Interview Questions",
    category: "Interview",
    level: "Advanced",
    color: "from-purple-500 to-indigo-600",
  },
];

export default function LatestResources() {
  return (
    <section className="bg-gradient-to-b from-white via-slate-50 to-indigo-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-bold text-slate-900">
            Latest Resources
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Explore the newest QA guides, templates, interview
            resources and practice materials.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {resources.map((item) => (

            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl border border-white/50 bg-white/70 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Thumbnail */}

              <div
                className={`flex h-48 items-center justify-center bg-gradient-to-br ${item.color}`}
              >
                <FileText className="h-16 w-16 text-white" />
              </div>

              {/* Content */}

              <div className="p-7">

                <div className="flex flex-wrap gap-2">

                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {item.category}
                  </span>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {item.level}
                  </span>

                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-600">
                  Free downloadable QA resource with practical
                  examples and best practices.
                </p>

                {/* Buttons */}

                <div className="mt-8 flex gap-3">

                  <button className="flex flex-1 items-center justify-center rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </button>

                  <button className="rounded-xl border border-slate-300 p-3 transition hover:bg-slate-100">
                    <Eye className="h-5 w-5 text-slate-700" />
                  </button>

                  <button className="rounded-xl border border-slate-300 p-3 transition hover:bg-slate-100">
                    <ArrowUpRight className="h-5 w-5 text-slate-700" />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}