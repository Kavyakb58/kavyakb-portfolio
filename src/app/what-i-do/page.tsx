import Navbar from "@/components/layout/Navbar";
import Expertise from "@/sections/what-i-do/Expertise";
import WhyChooseMe from "@/sections/what-i-do/WhyChooseMe";
import Workflow from "@/sections/what-i-do/Workflow";



export default function WhatIDoPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <Expertise />
      <WhyChooseMe />
            <Workflow />

    </main>
  );
}