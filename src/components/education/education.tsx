"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2 } from "lucide-react";

const education = [
  {
    period: "expected 2028",
    type: "University",
    title: "BSc. Computer Science",
    institution: "Christian Service University",
    description:
      "Currently pursuing a Computer Science degree with a focus on software development, computing fundamentals and practical application of technology.",
    icon: GraduationCap,
    current: true,
  },
  {
    period: "2015 — 2016",
    type: "Professional Training",
    title: "Software Engineering",
    institution: "IPMC · Takoradi",
    description:
      "Completed a Software Engineering programme covering practical software development concepts and programming fundamentals.",
    icon: Code2,
    current: false,
  },
];

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-white/[0.06] py-28"
    >
      <div className="container">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]">
            04 / Education
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            The foundation.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/40 sm:text-lg">
            The academic and professional training that has
            shaped my approach to software development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-14">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-[11px] top-0 hidden w-px bg-white/[0.08] sm:block" />

          <div className="space-y-6">
            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="relative sm:pl-10"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-8 hidden h-6 w-6 items-center justify-center rounded-full border border-[#d8ff45]/30 bg-[#08090b] sm:flex">
                    <span className="h-2 w-2 rounded-full bg-[#d8ff45]" />
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.018] p-7 transition-colors hover:border-white/[0.13] sm:p-9">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex gap-5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.02]">
                          <Icon
                            size={20}
                            strokeWidth={1.5}
                            className="text-[#d8ff45]"
                          />
                        </div>

                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d8ff45]">
                            {item.type}
                          </p>

                          <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-sm text-white/40">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.current && (
                          <span className="rounded-full border border-[#d8ff45]/20 bg-[#d8ff45]/[0.04] px-3 py-1.5 text-[10px] text-[#d8ff45]">
                            Current
                          </span>
                        )}

                        <span className="font-mono text-[10px] text-white/25">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-7 max-w-3xl text-sm leading-7 text-white/40 sm:ml-16 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}