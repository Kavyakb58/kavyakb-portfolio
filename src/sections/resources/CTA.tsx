import {
  ArrowRight,
  Briefcase,
  Mail,
  Github,
} from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[40px] border border-white/40 bg-white/70 p-10 shadow-2xl backdrop-blur-xl">

          {/* Background Glow */}

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative z-10 text-center">

            <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              🚀 Let's Build Quality Software
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
              Need QA Support?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Whether you're looking for Manual Testing,
              Automation Testing, API Testing, or QA consultation,
              I'd be happy to help improve your software quality.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <button className="inline-flex items-center rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-indigo-700">
                <Briefcase className="mr-2 h-5 w-5" />
                Hire Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>

              <button className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-50">
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </button>

              <button className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-50">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </button>

            </div>

            <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">

              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  20+
                </h3>
                <p className="mt-2 text-slate-600">
                  Free QA Resources
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  5+
                </h3>
                <p className="mt-2 text-slate-600">
                  Practice Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-indigo-600">
                  100%
                </h3>
                <p className="mt-2 text-slate-600">
                  Free Learning Materials
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}