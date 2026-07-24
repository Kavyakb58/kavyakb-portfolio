import {
  ClipboardList,
  FileText,
  PlayCircle,
  Bug,
  RefreshCw,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Requirements",
    description: "Analyze requirements",
  },
  {
    icon: FileText,
    title: "Planning",
    description: "Create test cases",
  },
  {
    icon: PlayCircle,
    title: "Execution",
    description: "Run manual & API tests",
  },
  {
    icon: Bug,
    title: "Bug Report",
    description: "Log & track defects",
  },
  {
    icon: RefreshCw,
    title: "Regression",
    description: "Verify bug fixes",
  },
  {
    icon: BadgeCheck,
    title: "Release",
    description: "Final QA validation",
  },
];

export default function Workflow() {
  return (
    <section className="bg-slate-30 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-4">
        {/* Heading */}
        <div className="text-center">

          <h2 className="mt--5 text-4xl font-bold text-slate-900">
            My Testing Workflow
          </h2>

          <p className="mx-auto mt-2 max-w-1xl text-slate-600">
            A streamlined workflow followed to deliver reliable software.
          </p>
        </div>

        {/* Workflow */}
        <div className="mt-5 flex items-center justify-between gap-1">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="flex flex-1 items-center"
              >
                {/* Card */}
                <div className="flex-1 rounded-2xl bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>

                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                    {index + 1}
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {step.description}
                  </p>
                </div>

                {/* Arrow */}
                {index !== steps.length - 1 && (
                  <ArrowRight className="mx-2 h-5 w-5 shrink-0 text-indigo-300" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}