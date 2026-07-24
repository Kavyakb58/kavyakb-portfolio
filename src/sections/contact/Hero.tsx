import Link from "next/link";
import { Mail, Download } from "lucide-react";
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-12">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Let's Build Quality Software Together
          </h1>

          <p className="mx-auto mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            Whether you're hiring a QA Engineer, need freelance software
            testing, or want to discuss a project, I'd be happy to connect.
            I'm available for Manual Testing, Automation Testing, API Testing,
            test planning, and quality assurance consulting.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                value: "24 hrs",
                label: "Response Time",
              },
              {
                value: "Remote",
                label: "Worldwide",
              },
              {
                value: "Manual • API ",
                label: "Testing Services",
              },
              {
                value: "Open",
                label: "Freelance",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-xl font-bold text-indigo-600">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}