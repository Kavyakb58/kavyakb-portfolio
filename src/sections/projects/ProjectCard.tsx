// src/sections/projects/ProjectCard.tsx

import Image from "next/image";
import { CheckCircle, FileText, GitBranch } from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  domain: string;
  description: string;
  image: string;
  highlights: string[];
  techStack: string[];
  github: string;
  documentation: string;
};

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex flex-col lg:flex-row">

        {/* Left - Image */}
        <div className="relative h-80 w-full lg:h-auto lg:w-2/5">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Right - Content */}
        <div className="flex-1 p-8">

          {/* Category */}
          <span className="inline-flex rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
            {project.category}
          </span>

          {/* Title */}
          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            {project.title}
          </h2>

          {/* Domain */}
          <p className="mt-2 text-base font-medium text-indigo-600">
            {project.domain}
          </p>

          {/* Description */}
          <p className="mt-6 leading-8 text-slate-600">
            {project.description}
          </p>

          {/* Highlights */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-900">
              Key Highlights
            </h3>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-slate-700"
                >
                  <CheckCircle
                    size={18}
                    className="text-emerald-500"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mt-8 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <GitBranch size={18} />
              GitHub
            </a>

            <a
              href={project.documentation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              <FileText size={18} />
              Documentation
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}