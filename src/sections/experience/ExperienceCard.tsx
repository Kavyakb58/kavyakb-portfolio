// src/sections/experience/ExperienceCard.tsx

import { Calendar, Briefcase, MapPin } from "lucide-react";

type Experience = {
  id: number;
  icon: React.ElementType;
  accentColor: string;

  duration: string;
  months: string;
  employmentType: string;
  workMode: string;
  location: string;

  company: string;
  companyType: string;
  role: string;
  description: string;

  responsibilities: string[];
  techStack: string[];
};

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  const Icon = experience.icon;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${experience.accentColor}`}
          >
            <Icon size={28} />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              {experience.role}
            </h3>

            <p className="mt-1 text-lg font-medium text-indigo-600">
              {experience.company}
            </p>

            <p className="text-sm text-slate-500">
              {experience.companyType}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{experience.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <Briefcase size={16} />
            <span>
              {experience.employmentType} • {experience.workMode}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{experience.location}</span>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-slate-900">About</h4>

        <p className="mt-3 leading-7 text-slate-600">
          {experience.description}
        </p>
      </div>

      {/* Responsibilities */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-slate-900">
          Responsibilities
        </h4>

        <ul className="mt-4 space-y-3">
          {experience.responsibilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-slate-600"
            >
              <span className="mt-2 h-2 w-2 rounded-full bg-indigo-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-slate-900">
          Tech Stack
        </h4>

        <div className="mt-4 flex flex-wrap gap-3">
          {experience.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}