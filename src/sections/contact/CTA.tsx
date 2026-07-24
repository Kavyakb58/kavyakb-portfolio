import Link from "next/link";
import { ArrowRight, Download, FolderOpen } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 px-8 py-16 shadow-2xl md:px-16">

          {/* Background Blur */}
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 text-center">

            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl">
              🚀 Let's Work Together
            </span>

            <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
              Ready to Build
              <br />
              High-Quality Software?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
              Whether you need Manual Testing, Automation Testing,
              API Testing, or a QA Engineer for your next project,
              I'm here to help deliver reliable software.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-indigo-700 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                Hire Me
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/resume.pdf"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-xl transition-all hover:bg-white/20"
              >
                <Download className="h-5 w-5" />
                Download Resume
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-xl transition-all hover:bg-white/20"
              >
                <FolderOpen className="h-5 w-5" />
                View Projects
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}