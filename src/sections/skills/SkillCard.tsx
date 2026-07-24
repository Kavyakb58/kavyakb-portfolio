import { ReactNode } from "react";
import SkillFooter from "./SkillFooter";

interface SkillCardProps {
  icon: ReactNode;
  title: string;
  skills: string[];
  experience: string;
  rating: number;
}

export default function SkillCard({
  icon,
  title,
  skills,
  experience,
  rating,
}: SkillCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <div className="rounded-xl bg-indigo-50 p-3">
          {icon}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {title}
          </h3>

          <p className="text-sm text-gray-500">
            QA Expertise
          </p>
        </div>
      </div>

      {/* Skills List */}
      <ul className="space-y-3">
        {skills.map((skill) => (
          <li
            key={skill}
            className="flex items-center gap-3 text-gray-700"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-600"></span>

            <span>{skill}</span>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <SkillFooter
        experience={experience}
        rating={rating}
      />
    </div>
  );
}