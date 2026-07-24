// src/sections/experience/ExperienceTimeline.tsx

import Container from "@/components/layout/Container";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "./data";

export default function ExperienceTimeline() {
  return (
    <section className="bg-slate-50 pt-0 pb-20">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-slate-300 md:block" />

            <div className="space-y-16">
              {experiences.map((experience) => {
                const Icon = experience.icon;

                return (
                  <div
                    key={experience.id}
                    className="relative flex flex-col gap-8 md:flex-row"
                  >
                    {/* Timeline Icon */}
                    <div className="relative z-10 hidden w-12 justify-center md:flex">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ${experience.accentColor}`}
                      >
                        <Icon size={22} />
                      </div>
                    </div>

                    {/* Experience Card */}
                    <div className="flex-1">
                      <ExperienceCard experience={experience} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}