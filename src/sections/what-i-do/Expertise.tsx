"use client";

import { useState } from "react";
import { Bug, Bot, Waypoints, ArrowRight } from "lucide-react";

const expertise = [
  {
    id: "manual",
    icon: Bug,
    title: "Manual Testing",
    color: "bg-indigo-100 text-indigo-600",
    description:
      "Ensure your application delivers a reliable and seamless user experience through structured manual testing. I verify software functionality, identify defects, and validate business requirements before release.",
    overview:
      "I perform end-to-end manual testing by understanding requirements, designing test scenarios, executing test cases, reporting defects, and validating fixes. My focus is to ensure applications meet quality standards across web and mobile platforms.",

    skills: [
      "Requirement Analysis",
      "Test Planning",
      "Test Scenario Design",
      "Test Case Design",
      "Test Case Execution",
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Exploratory Testing",
      "UI Testing",
      "Cross-Browser Testing",
      "Cross-Platform Testing",
      "Bug Reporting",
      "Defect Tracking",
      "RTM",
      "Test Summary Reports",
    ],

    tools: [
      "Jira",
      "BrowserStack",
      "Google Sheets",
      "BrowserStack",
      "Chrome DevTools",
    ],
  },

  {
    id: "automation",
    icon: Bot,
    title: "Automation Testing",
    color: "bg-emerald-100 text-emerald-600",

    description:
      "Automate repetitive test scenarios to improve regression efficiency, reduce manual effort, and support faster software releases through reliable test automation.",

    overview:
      "I build and maintain automation scripts using Selenium WebDriver with Java and TestNG. I follow the Page Object Model, execute automated test suites through CI/CD pipelines, and maintain reusable automation frameworks.",

    skills: [
      "Java",
      "Selenium WebDriver",
      "TestNG",
      "Page Object Model",
      "Data-Driven Testing",
      "Cross-Browser Automation",
      "Regression Automation",
      "Smoke Automation",
      "Assertions",
      "Wait Strategies",
      "TestNG Reports",
      "Automation Framework Maintenance",
      "CI/CD Integration",
    ],

    tools: [
      "Selenium",
      "Java",
      "TestNG",
      "Maven",
      "Jenkins",
      "Git",
      "Bitbucket",
      "IntelliJ IDEA",
      "Eclipse",
    ],
  },

  {
    id: "api",
    icon: Waypoints,
    title: "API Testing",
    color: "bg-orange-100 text-orange-600",

    description:
      "Validate APIs to ensure reliable communication between applications by verifying requests, responses, authentication, status codes, and business logic.",

    overview:
      "I perform manual API testing using Postman and support API automation with Rest Assured. My testing includes request validation, response verification, authentication, error handling, and API workflow testing.",

    skills: [
      "API Fundamentals",
      "REST APIs",
      "HTTP Methods",
      "Request Validation",
      "Response Validation",
      "Status Codes",
      "JSON Validation",
      "Authentication",
      "Authorization",
      "Headers & Parameters",
      "Query Parameters",
      "Path Parameters",
      "Environment Variables",
      "Collections",
      "Collection Runner",
      "API Chaining",
      "Error Handling",
    ],

    tools: [
      "Postman",
      "Swagger",
      "Rest Assured",
      "JSON",
      "Maven",
      "IntelliJ IDEA",
    ],
  },
];
export default function Expertise() {
  const [activeService, setActiveService] = useState("");

  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white pt-8 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}

        <div className="mx-auto max-w-4xl text-center">

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Services I Offer
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            Delivering high-quality software through Manual Testing,
            Automation Testing, and API Testing.
          </p>

        </div>

        {/* Service Cards */}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {expertise.map((item) => {
            const Icon = item.icon;
            const isOpen = activeService === item.id;

            return (
              <div
                key={item.id}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Icon */}

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon className="h-8 w-8" />
                </div>

                {/* Title */}

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                {/* Learn More */}

                <button
                  onClick={() =>
                    setActiveService(isOpen ? "" : item.id)
                  }
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-700"
                >
                  {isOpen ? "Show Less" : "Learn More"}

                  <ArrowRight
                    className={`h-5 w-5 transition-transform duration-300 ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-6 border-t border-slate-200 pt-6">

                    <h4 className="text-lg font-semibold text-slate-900">
                      Overview
                    </h4>

                    <p className="mt-3 leading-7 text-slate-600">
                      {item.overview}
                    </p>

                    <h4 className="mt-6 text-lg font-semibold text-slate-900">
                      Skills
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <h4 className="mt-6 text-lg font-semibold text-slate-900">
                      Tools
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-indigo-100 px-3 py-2 text-sm font-medium text-indigo-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                  </div>
                )}
              </div>
            );
          })}
                  </div>
      </div>
    </section>
  );
}