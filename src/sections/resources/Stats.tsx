import {
  FolderOpen,
  FileText,
  Download,
  FolderGit2,
} from "lucide-react";

const stats = [
  {
    icon: FolderOpen,
    value: "20+",
    label: "Resources",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: FileText,
    value: "10+",
    label: "Templates",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Download,
    value: "500+",
    label: "Downloads",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: FolderGit2,
    value: "5+",
    label: "Projects",
    color: "bg-purple-100 text-purple-600",
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-12">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-4xl font-bold text-slate-900">
                  {item.value}
                </h3>

                <p className="mt-2 text-slate-500">
                  {item.label}
                </p>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}