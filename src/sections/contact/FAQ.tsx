"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What QA services do you provide?",
    answer:
      "I provide Manual Testing, Automation Testing (Selenium), API Testing (Postman), Test Case Design, Regression Testing, Bug Reporting, QA documentation, and end-to-end testing support.",
  },
  {
    question: "Are you available for freelance projects?",
    answer:
      "Yes. I'm available for freelance QA projects, startup collaborations, contract roles, and long-term testing engagements.",
  },
  {
    question: "Which tools and technologies do you use?",
    answer:
      "I work with Selenium, Java, TestNG, Postman, Jira, Git, GitHub, Maven, Jenkins, SQL, and modern QA workflows.",
  },
  {
    question: "How can we start working together?",
    answer:
      "Simply send me a message using the contact form or email. I'll understand your requirements and recommend the best testing approach.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gradient-to-b from-slate-50 via-white to-indigo-50 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-lg leading-8 text-slate-600">
            Answers to the questions I receive most often from recruiters,
            startups, and clients.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-8 py-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-1 rounded-full bg-indigo-600" />

                    <h3 className="text-lg font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                      isOpen
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-14 pb-8 text-[16px] leading-8 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}