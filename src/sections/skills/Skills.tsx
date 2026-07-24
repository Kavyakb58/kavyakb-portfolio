import Container from "@/components/layout/Container";
import SkillCard from "./SkillCard";
import {
  Bug,
  Bot,
  Globe,
  Wrench,
  BookOpen,
  Workflow,
} from "lucide-react";

const skills = [
  {
    icon: <Bug className="h-6 w-6 text-indigo-600" />,
    title: "Manual Testing",
    experience: "1+ Year",
    rating: 4.5,
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "UI Testing",
      "E2E Testing",

      "Cross Browser Testing",
      "Exploratory Testing",
    ],
  },
  {
    icon: <Bot className="h-6 w-6 text-indigo-600" />,
    title: "Automation Testing",
    experience: "7 Months",
    rating: 4.2,
    skills: [
      "Java",
      "Selenium",
      "TestNG",
      "Page Object Model",
      "Maven",
      "Allure Report",
      "Data Driven Testing",
      "Hybrid Framework",
    ],
  },
  {
    icon: <Globe className="h-6 w-6 text-indigo-600" />,
    title: "API Testing",
    experience: "Hands-on Projects",
    rating: 4.0,
    skills: [
      "Postman",
      "REST API",
      "Rest Assured",
      "HTTP Methods",
      "Status Codes",
      "Request Validation",
      "Response Validation",
      "SQL",
    ],
  },
    {
  icon: <Workflow className="h-6 w-6 text-indigo-600" />,
  title: "Testing Flow",
  experience: "1+ Year",
  rating: 4.5,
  skills: [
    "Requirement Analysis",
    "Test Planning",
    "Test Case Creation",
    "Traceability Matrix",
    "Test Case Execution",
    "Bug Reporting",
    "Test Summary Report",
  ],
},
  {
    icon: <Wrench className="h-6 w-6 text-indigo-600" />,
    title: "Tools",
    experience: "Daily Workflow",
    rating: 4.3,
    skills: [
      "Jira",
      "Git",
      "GitHub",
      "Bitbucket",
      "Jenkins",
      "Docker",
      "IntelliJ IDEA",
    ],
  },
  {
    icon: <BookOpen className="h-6 w-6 text-indigo-600" />,
    title: "Currently Learning",
    experience: "Continuous Learning",
    rating: 3.0,
    skills: [
      "Playwright",
      "TypeScript",
      "Appium",
      "AI Testing",
    ],
  },
];

export default function Skills() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-8">
          <Container>
            <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-5xl">
           Skills That Power Quality
          </h1>

          <p className="mt-2 text-lg leading-12 text-gray-600">
            Every tool and skill I use to ensure software quality.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((item) => (
            <SkillCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              skills={item.skills}
              experience={item.experience}
              rating={item.rating}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}