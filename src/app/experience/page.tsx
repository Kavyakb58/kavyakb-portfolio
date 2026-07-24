import Navbar from "@/components/layout/Navbar";

import ExperienceHero from "@/sections/experience/ExperienceHero";
import ExperienceTimeline from "@/sections/experience/ExperienceTimeline";

export const metadata = {
  title: "Experience | Kavya K B",
  description:
    "Professional experience in Manual Testing, Automation Testing, API Testing, and QA Engineering.",
};

export default function ExperiencePage() {
  return (
      <>
        <Navbar />
    
    <main>
        
      <ExperienceHero />
      <ExperienceTimeline />
    </main>
   </>
  );
}