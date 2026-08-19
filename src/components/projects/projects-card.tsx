"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from 'react-icons/fa';
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <motion.article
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
        duration: 0.5,
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.018] transition-all duration-300 hover:border-white/[0.14]"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#d8ff45]/[0.035] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative p-7 sm:p-9">
        {/* Top row */}
        <div className="flex items-start justify-between gap-5">
          <span className="font-mono text-sm text-white/20">
            {project.number}
          </span>

          <span
            className={[
              "rounded-full border px-3 py-1.5 text-[10px]",
              project.status === "Live"
                ? "border-[#d8ff45]/20 text-[#d8ff45]"
                : "border-white/8 text-white/30",
            ].join(" ")}
          >
            {project.status}
          </span>
        </div>

        {/* Category */}
        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.25em] text-[#d8ff45]">
          {project.category}
        </p>

        {/* Title */}
        <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/[0.07] bg-white/1.5 px-3 py-1.5 text-[11px] text-white/35"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-9 flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/8 px-4 py-2.5 text-xs text-white/45 transition-all hover:border-white/20 hover:text-white"
            >
              <FaGithub size={15} />

              Github
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#d8ff45] px-4 py-2.5 text-xs font-medium text-[#08090b] transition-transform hover:-translate-y-0.5"
            >
              <ExternalLink size={15} />

              Live site
            </a>
          )}

          <div className="ml-auto text-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#d8ff45]">
            <ArrowUpRight size={21} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}