import {
  Mail,
  Instagram,
  Linkedin,
  Github,
  Youtube,
  ArrowUpRight,
} from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    value: "email",
    description: "Freelance work & collaborations",
    color: "from-indigo-600 to-purple-600",
    href: "mailto:kavyakb.work@gmail.com",
    action: "Email Me",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "Testavya",
    description: "QA tips, roadmaps & testing content",
    color: "from-pink-500 via-red-500 to-yellow-500",
    href: "https://instagram.com/testavya",
    action: "Follow",
  },
  {
    icon: Youtube,
    title: "YouTube",
    value: "Youtube",
    description: "QA tutorials & real-world projects",
    color: "from-red-500 to-red-600",
    href: "https://www.youtube.com/@testavya_by_kavya",
    action: "Subscribe",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "Kavya K B",
    description: "QA Engineer",
    color: "from-blue-500 to-cyan-500",
    href: "https://www.linkedin.com/in/kavyakb58/",
    action: "Connect",
  },
  {
    icon: Github,
    title: "GitHub",
    value: "github",
    description: "QA projects & automation frameworks",
    color: "from-slate-700 to-black",
    href: "https://github.com/Kavyakb58/",
    action: "View",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
         <div className="mx-auto max-w-4xl text-center">
                  <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Connect With Me
          </h1>

          <p className="mx-auto mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            Feel free to reach out through email or connect with me on social
            media for collaborations, freelance opportunities, and QA-related
            discussions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {contactLinks.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
              >
                <div
                  className={`inline-flex rounded-2xl bg-gradient-to-r ${item.color} p-4 shadow-lg`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 break-all font-medium text-indigo-600">
                  {item.value}
                </p>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600 transition-all group-hover:gap-3">
                  {item.action}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}