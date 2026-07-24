import {
  Download,
  Eye,
  FileText,
  Sparkles,
} from "lucide-react";

export default function FeaturedResource() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mb-10">

          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            <Sparkles className="h-4 w-4" />
            Featured Resource
          </span>

        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/40 bg-white/70 shadow-2xl backdrop-blur-xl">

          <div className="grid items-center gap-10 lg:grid-cols-3">

            {/* Thumbnail */}

            <div className="p-8">

              <div className="flex h-72 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 text-white shadow-xl">

                <div className="text-center">

                  <FileText className="mx-auto mb-6 h-16 w-16" />

                  <h3 className="text-3xl font-bold">
                    Manual Testing
                  </h3>

                  <p className="mt-2 text-indigo-100">
                    Beginner → Advanced
                  </p>

                </div>

              </div>

            </div>

            {/* Content */}

            <div className="lg:col-span-2 p-8">

              <h2 className="text-4xl font-bold text-slate-900">
                Manual Testing Roadmap
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                A complete roadmap covering SDLC, STLC, Test
                Cases, Bug Reporting, Jira, RTM, Agile,
                Real-Time Projects and Interview Preparation.
              </p>

              {/* Tags */}

              <div className="mt-8 flex flex-wrap gap-3">

                <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
                  Beginner Friendly
                </span>

                <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
                  PDF Guide
                </span>

                <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
                  Practical Examples
                </span>

                <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
                  100% Free
                </span>

              </div>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-4">

                <button className="inline-flex items-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-700">

                  <Download className="mr-2 h-5 w-5" />

                  Download PDF

                </button>

                <button className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50">

                  <Eye className="mr-2 h-5 w-5" />

                  Preview

                </button>

              </div>

              {/* Info */}

              <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">

                <div>
                  <p className="text-3xl font-bold text-indigo-600">
                    25+
                  </p>

                  <p className="text-slate-500">
                    Pages
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-indigo-600">
                    PDF
                  </p>

                  <p className="text-slate-500">
                    Format
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-indigo-600">
                    Free
                  </p>

                  <p className="text-slate-500">
                    Download
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}