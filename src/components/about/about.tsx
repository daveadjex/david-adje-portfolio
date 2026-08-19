"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layers3 } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    value: "Full-Stack",
    label: "Development",
  },
  {
    icon: Database,
    value: "API + DB",
    label: "Backend systems",
  },
  {
    icon: Layers3,
    value: "SaaS",
    label: "Product development",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-white/6 py-28"
    >
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          {/* Section label */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]">
              01 / About
            </p>

            <h2 className="mt-5 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl">
              Building things that solve real problems.
            </h2>
          </div>

          {/* Content */}
          <div>
            <div className="max-w-3xl space-y-6 text-base leading-8 text-white/50 sm:text-lg">
              <p>
                I&apos;m David Assemien Adje, a Computer Science
                student at Christian Service University and an
                aspiring full-stack developer based in Kumasi,
                Ghana.
              </p>

              <p>
                My interest in software development goes beyond
                writing code. I enjoy understanding a problem,
                designing how the system should work and then
                turning that idea into useful software.
              </p>

              <p>
                I work across the frontend, backend and database
                layers, with experience building dashboards,
                management systems, APIs and SaaS applications.
              </p>

              <p>
                I&apos;m currently looking for opportunities where
                I can contribute to real projects, learn from
                experienced developers and continue growing as a
                software engineer.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.value}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.3,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                    className="bg-[#0a0b0e] p-6"
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#d8ff45]"
                    />

                    <p className="mt-5 text-lg font-medium text-white">
                      {item.value}
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      {item.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}