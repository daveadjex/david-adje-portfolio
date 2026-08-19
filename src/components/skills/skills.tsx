"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Database,
  Globe,
  Server,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: Globe,
    title: "Frontend",
    description:
      "Building responsive, accessible and polished interfaces.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    icon: Server,
    title: "Backend",
    description:
      "Building APIs and application logic that power real products.",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express",
      "REST APIs",
    ],
  },
  {
    icon: Database,
    title: "Database",
    description:
      "Working with structured data and application persistence.",
    skills: [
      "PostgreSQL",
      "SQL",
      "Supabase",
      "Prisma",
      "SQLAlchemy",
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    description:
      "The tools I use to develop, test and ship software.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Vercel",
      "VS Code",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/6 py-28"
    >
      <div className="container">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]">
            02 / Skills
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            The tools I build with.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/40 sm:text-lg">
            A practical technology stack focused on building
            modern applications from the interface to the
            database.
          </p>
        </div>

        {/* Skills */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="bg-[#0a0b0e] p-7 sm:p-9"
              >
                <Icon
                  size={22}
                  strokeWidth={1.5}
                  className="text-[#d8ff45]"
                />

                <h3 className="mt-6 text-xl font-medium text-white">
                  {group.title}
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-white/35">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/[0.07] bg-white/2 px-3 py-1.5 text-xs text-white/50 transition-colors hover:border-[#d8ff45]/20 hover:text-[#d8ff45]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional technologies */}
        <div className="mt-10 flex items-center gap-4">
          <Braces
            size={17}
            className="text-[#d8ff45]"
          />

          <p className="text-sm text-white/25">
            Always learning, experimenting and adding new
            technologies to the stack.
          </p>
        </div>
      </div>
    </section>
  );
}