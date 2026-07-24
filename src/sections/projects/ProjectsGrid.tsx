import { projects } from "./data";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <div className="space-y-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}