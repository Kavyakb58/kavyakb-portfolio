import Link from "next/link";
import Container from "@/components/layout/Container";
import FloatingCard from "@/components/dashboard/FloatingCard";
import ProfileImage from "@/components/dashboard/ProfileImage";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div className="text-center lg:text-left">
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">
              👋 Hello, I'm
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl lg:text-7xl">
              Kavya K B
            </h1>

            <h2 className="mt-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-xl font-semibold text-transparent md:text-2xl">
              QA Engineer • Freelancer • Building Testavya
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-gray-600 lg:mx-0">
              I’m a passionate QA Engineer focused on delivering reliable,
              high-quality software through Manual Testing, Automation Testing,
              API Testing, and Quality Engineering. I enjoy transforming complex
              testing challenges into efficient, scalable solutions while
              helping teams build products users can trust.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/qa-dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-indigo-700 hover:shadow-lg"
              >
                Explore My QA Dashboard
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/Kavya_KB_Resume.pdf"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 hover:shadow-md"
              >
                <Download size={18} />
                Download Resume
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative mt-10 flex justify-center lg:mt-0">
            <ProfileImage />

            {/* Experience */}
            <div className="absolute left-2 top-2 md:left-0 md:top-5">
              <FloatingCard
                icon="💼"
                title="1 Year"
                subtitle="QA Experience"
              />
            </div>

            {/* Manual Testing */}
            <div className="absolute bottom-10 left-2 md:bottom-16 md:-left-12">
              <FloatingCard
                icon="📝"
                title="2000+ Test Cases"
                subtitle="Designed & Executed"
              />
            </div>

            {/* Automation */}
            <div className="absolute right-2 top-8 md:right-0 md:top-12">
              <FloatingCard
                icon="🤖"
                title="300+ Automation"
                subtitle="Java • Selenium"
              />
            </div>

            {/* API Testing */}
            <div className="absolute bottom-2 right-2 md:bottom-5 md:-right-6">
              <FloatingCard
                icon="🌐"
                title="API Testing"
                subtitle="Postman • REST Assured"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}