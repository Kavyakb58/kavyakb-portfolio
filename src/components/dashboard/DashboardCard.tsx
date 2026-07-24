import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Left - Hero */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-2">
        <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-600">
          👋 Welcome
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          Junior QA Engineer
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Passionate about delivering high-quality software through Manual
          Testing, Automation Testing, API Testing, and continuous learning.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            <Download size={18} />
            Download Resume
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100"
          >
            View Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Right - Snapshot */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          QA Snapshot
        </h2>

        <div className="mt-8 space-y-5">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="font-medium text-slate-700">
              Experience
            </span>

            <span className="font-bold text-indigo-600">
              1+ Year
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="font-medium text-slate-700">
              Test Cases
            </span>

            <span className="font-bold text-indigo-600">
              2000+
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="font-medium text-slate-700">
              Automation
            </span>

            <span className="font-bold text-indigo-600">
              300+
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="font-medium text-slate-700">
              API Testing
            </span>

            <span className="font-bold text-indigo-600">
              Postman
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="font-medium text-slate-700">
              Bug Tracking
            </span>

            <span className="font-bold text-indigo-600">
              Jira
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}