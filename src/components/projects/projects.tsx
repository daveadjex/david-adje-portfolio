import { ArrowUpRight } from "lucide-react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/projects-card";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/6 py-28"
    >
      <div className="container">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]">
              03 / Projects
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
              Selected work.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/40 sm:text-lg">
              Projects I've worked on while learning, experimenting
              and building real-world software.
            </p>
          </div>

          <a
            href="https://github.com/daveadjex"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm text-white/40 transition-colors hover:text-white"
          >
            More on GitHub

            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Projects */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}