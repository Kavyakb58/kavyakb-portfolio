import Container from "@/components/layout/Container";
import Snapshot from "./Snapshot";

export default function QADashboard() {
  return (
  <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-8">
                <Container>
                  <div className="mx-auto max-w-4xl text-center">
                  <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Software Testing Dashboard
            </h1>
  

          <p className="mx-auto mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            A quick overview of my experience in Manual Testing,
            Automation Testing, API Testing, CI/CD and Quality Engineering
            projects.
          </p>
        </div>

        {/* Snapshot immediately below */}
        <div className="mt-5">
          <Snapshot />
        </div>
      </Container>
    </section>
  );
}