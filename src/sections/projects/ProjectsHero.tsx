// src/sections/projects/ProjectsHero.tsx

import Container from "@/components/layout/Container";

export default function ProjectsHero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-8">
              <Container>
                <div className="mx-auto max-w-4xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Projects
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Explore my hands-on QA projects covering Manual Testing,
            Automation Testing, and API Testing. Each project demonstrates
            practical testing techniques, real-world scenarios, and industry
            best practices.
          </p>
        </div>
      </Container>
    </section>
  );
}