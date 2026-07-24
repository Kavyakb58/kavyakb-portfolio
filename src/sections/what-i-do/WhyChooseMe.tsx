"use client";

import Link from "next/link";
import {
  ArrowRight,
  Mail,
  CheckCircle2,
  Bug,
  ClipboardCheck,
  Globe,
  Users,
  Rocket,
} from "lucide-react";

const features = [
  "Manual & Automation Testing",
  "API Testing & Validation",
  "Structured Test Documentation",
  "Agile Team Collaboration",
  "Continuous Learning",
];

const cards = [
  {
    icon: Bug,
    title: "Software Testing",
    desc: "Functional, Regression, Smoke and Exploratory Testing.",
    color: "bg-indigo-100 text-indigo-500",
  },
  {
    icon: ClipboardCheck,
    title: "Test Design",
    desc: "Test Cases, RTM, Test Plans and Bug Reports.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Users,
    title: "Collaboration",
    desc: "Agile Scrum, Jira and effective team communication.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Rocket,
    title: "Quality Focus",
    desc: "Reliable software through structured testing.",
    color: "bg-violet-100 text-violet-600",
  },
];

export default function WhyChooseMe() {
  return (
    <section className="bg-slate-50 py-5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              Why Choose Me
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900 lg:text-5xl">
              Building Software
              <span className="block text-indigo-600">
                You Can Trust
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              I help businesses deliver reliable software through manual
              testing, automation, API validation, and structured quality
              assurance practices that improve every release.
            </p>

            <div className="mt-5 space-y-2">
              {features.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  </div>

                  <span className="text-lg font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

        

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                View Projects
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
              >
                <Mail className="h-5 w-5" />
                Contact Me
              </Link>
            </div>
          </div>

          {/* RIGHT */}

          <div className="space-y-4">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="group flex items-start gap-3 rounded-full border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-4xl ${card.color}`}
                  >
                    <Icon className="h-12 w-12" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {card.title}
                    </h3>

                    <p className="mt-1 leading-7 text-slate-600">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}