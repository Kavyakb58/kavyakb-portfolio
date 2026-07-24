// src/sections/experience/data.tsx

import { BriefcaseBusiness, Building2 } from "lucide-react";

export const experiences = [
  {
    id: 2,

    icon: BriefcaseBusiness,
    accentColor: "bg-indigo-600",

    duration: "Jul 2024 – Jan 2025",
    months: "6 Months",
    employmentType: "Full-time",
    workMode: "Onsite",
    location: "Bangalore",

    company: "BrightChamps",
    companyType: "EdTech (LMS Platform)",
    role: "Quality Assurance Intern",

    description:
      "Worked on the BrightChamps Learning Management System (LMS), validating application quality and collaborating with Agile teams to deliver a reliable learning experience.",

    responsibilities: [
      "Executed manual testing for 2,000+ learning modules across Web, Android, and iOS platforms.",
      "Designed and executed comprehensive test cases, ensuring high product quality before every release.",
      "Managed the complete defect lifecycle using Jira, including reporting, tracking, verification, and closure.",
      "Created QA documentation including Test Plans, RTM, Test Cases, and Test Execution Reports.",
      "Collaborated with developers and product teams to validate new features and production fixes.",
      "Performed functional, regression, smoke, exploratory, and cross-platform testing.",

    ],

    techStack: [
      "Manual Testing",
      "Jira",
      "SDLC",
      "STLC",
      "RTM",
      "Test Planning",
      "Test Case",
      "Bug Reporting",
    ],
  },

  {
    id: 1,

    icon: Building2,
    accentColor: "bg-emerald-600",

    duration: "May 2025 – Nov 2025",
    months: "6 Months",
    employmentType: "Full-time",
    workMode: "Onsite",
    location: "Bangalore",

    company: "Indusface",
    companyType: "Cybersecurity (WAF)",

    role: "Intern-QA",

    description:
      "Built and maintained automation frameworks for a Web Application Firewall (WAF), executed CI/CD pipelines, and performed API testing.",

    responsibilities: [
      "Developed and maintained 300+ Selenium automation test cases using Java, TestNG, and Page Object Model.",
      "Executed automated test suites through Jenkins CI/CD, enabling faster and reliable regression testing.",
      "Performed end-to-end functional and regression testing across UI and backend workflows.",
      "Validated REST APIs using Postman and Rest Assured, verifying authentication, requests, responses, and status codes.",
      "Reported and tracked 30+ critical defects using Jira while collaborating closely with developers.",
      "Worked with Git, Bitbucket, Maven, and Agile Scrum to support continuous software delivery.",
    ],

    techStack: [
      "Java",
      "Selenium",
      "TestNG",
      "Postman",
      "Jenkins",
      "Git",
      "Bitbucket",
      "Maven",
      "Jira",
    ],
  },
];