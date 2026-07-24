"use client";

import {
  Briefcase,
  ClipboardCheck,
  Bot,
  Server,
  Bug,
  FolderKanban,
  Layers3,
  GitBranch,
} from "lucide-react";

const stats = [
  {
    title: "Experience",
    value: "1 Year",
    subtitle: "Internship Experience",
    icon: Briefcase,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Manual Test Cases",
    value: "2000+",
    subtitle: "Created & Executed",
    icon: ClipboardCheck,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    title: "Automation Scripts",
    value: "300+",
    subtitle: "Selenium Automation",
    icon: Bot,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    title: "API Testing",
    value: "30+",
    subtitle: "Requests Tested",
    icon: Server,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    title: "Defects Reported",
    value: "500",
    subtitle: "Bugs Logged",
    icon: Bug,
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
  },
  {
    title: "Projects Tested",
    value: "3",
    subtitle: "Real-world Projects",
    icon: FolderKanban,
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    title: "Framework",
    value: "Hybrid",
    subtitle: "Automation Framework",
    icon: Layers3,
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-600",
  },
  {
    title: "CI/CD",
    value: "Jenkins",
    subtitle: "Pipeline",
    icon: GitBranch,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
];


export default function Snapshot() {
  return (
    <div className="mt-6">
      {/* Cards */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl ${item.iconBg}`}
              >
                <Icon className={item.iconColor} size={26} />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {item.value}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tech Stack */}

      
    </div>
  );
}