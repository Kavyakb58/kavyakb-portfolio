import {
  FolderOpen,
  Download,
  Gift,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white pt-24 pb-16">

      {/* Background Blur */}

      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:px-8">

        {/* Left */}

        <div className="flex-1">

          <span className="inline-flex items-center rounded-full border border-indigo-100 bg-white/70 px-4 py-2 text-sm font-medium text-indigo-700 backdrop-blur">
            ✨ Free QA Learning Resources
          </span>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Resources
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Free QA roadmaps, templates, practice projects,
            cheat sheets, and learning resources to help you
            become a better Software Tester.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="inline-flex items-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-700">
              Browse Resources
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>

            <button className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">
              View GitHub
            </button>

          </div>

          {/* Stats */}

          <div className="mt-12 flex flex-wrap gap-10">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3">
                <FolderOpen className="h-6 w-6 text-indigo-600" />
              </div>

              <div>
                <h3 className="text-2xl font-bold">20+</h3>
                <p className="text-sm text-slate-500">
                  Resources
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3">
                <Download className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <h3 className="text-2xl font-bold">10+</h3>
                <p className="text-sm text-slate-500">
                  Downloads
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3">
                <Gift className="h-6 w-6 text-purple-600" />
              </div>

              <div>
                <h3 className="text-2xl font-bold">100%</h3>
                <p className="text-sm text-slate-500">
                  Free
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex flex-1 justify-center">

          <div className="relative flex h-[420px] w-[420px] items-center justify-center">

            <div className="absolute h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl" />

            <div className="relative rounded-[40px] border border-white/40 bg-white/50 p-10 shadow-2xl backdrop-blur-xl">

              <div className="space-y-5">

                <div className="rounded-2xl bg-indigo-100 p-5 shadow">
                  📄 Manual Testing Roadmap
                </div>

                <div className="rounded-2xl bg-emerald-100 p-5 shadow">
                  📚 Test Plan Template
                </div>

                <div className="rounded-2xl bg-orange-100 p-5 shadow">
                  🚀 Practice Projects
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}