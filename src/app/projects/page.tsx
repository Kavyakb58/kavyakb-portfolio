import Navbar from "@/components/layout/Navbar";
import ProjectsHero from "@/sections/projects/ProjectsHero";
import ProjectsGrid from "@/sections/projects/ProjectsGrid";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <ProjectsHero />
      <ProjectsGrid />
    </main>
  );
}