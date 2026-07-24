import Container from "@/components/layout/Container";

export default function ExperienceHero() {
  return (
  <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-8">
            <Container>
              <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Professional Experience
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Building reliable software through Manual Testing, Automation
            Testing, API Testing, and Agile collaboration across EdTech and
            Cybersecurity products.
          </p>
        </div>
      </Container>
    </section>
  );
}