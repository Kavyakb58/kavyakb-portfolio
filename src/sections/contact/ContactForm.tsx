"use client";

import { Send, User, Mail, MessageSquare } from "lucide-react";

export default function ContactForm() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Send Me a Message
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Whether it's a freelance project, QA consultation, or collaboration,
            I'd love to hear from you.
          </p>
        </div>

        <div className="rounded-3xl border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-xl">

          <form className="space-y-6">

            {/* Name */}

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Email */}

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Subject */}

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Subject
              </label>

              <input
                type="text"
                placeholder="Project, Freelance, Collaboration..."
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            {/* Message */}

            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Message
              </label>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-5 h-5 w-5 text-slate-400" />

                <textarea
                  rows={6}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Button */}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold text-white transition hover:scale-[1.02] hover:shadow-xl"
            >
              <Send className="h-5 w-5" />
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}