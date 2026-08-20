"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { FaGithub } from 'react-icons/fa'; 

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-48 top-32 h-128 w-lg rounded-full bg-[#d8ff45]/[0.035] blur-3xl" />

      <div className="container grid gap-16 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="mb-7 flex items-center gap-3 text-sm text-white/45"
          >
            <span className="h-2 w-2 rounded-full bg-[#d8ff45] shadow-[0_0_15px_#d8ff45]" />

            Open to part-time & remote opportunities
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.05,
            }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]"
          >
            Junior Full-Stack Developer
          </motion.p>

          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.65,
              delay: 0.1,
            }}
            className="text-balance mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6.5rem]"
          >
            David
            <br />
            <span className="text-white/30">
              Assemien Adje.
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            className="mt-8 max-w-2xl text-base leading-7 text-white/50 sm:text-lg"
          >
            I build practical digital products with modern
            web technologies — from polished interfaces to
            APIs, databases and complete full-stack systems.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.28,
            }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full text-(--background) bg-(--accent) px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              style={{color: "#000000"}}
            >
              View my work

              <ArrowDownRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 text-(--background)"
              />
            </a>

            <a
              href="https://github.com/daveadjex"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm text-(--foreground) transition-colors hover:border-white/25 hover:text-white"
            >
              <FaGithub size={17} />
              GitHub
            </a>
            <a
              href="/resume/David-Assemien-Adje-CV.pdf"
              download="David-Assemien-Adje-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm text-white/70 transition-colors hover:border-white/25 hover:text-white"
            >
              <Download size={17} />
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Identity card */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
            delay: 0.25,
          }}
          className="hidden lg:block"
        >
          <div className="rounded-4xl border border-white/8 bg-white/2.5 p-2">
            <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl border border-white/6 bg-[#0b0d10] p-8">
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#d8ff45]/10 blur-3xl" />

              <div className="relative flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
                <span>Dadje.dev</span>
                <span>GH / 2026</span>
              </div>

              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/25">
                  Focus
                </p>

                <h2 className="mt-3 text-4xl font-medium tracking-[-0.04em]">
                  Full-stack
                  <br />
                  <span className="text-[#d8ff45]">
                    development.
                  </span>
                </h2>
              </div>

              <div className="relative">
                <p className="text-xs text-white/25">
                  Currently based in
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm text-white/65">
                  <MapPin
                    size={14}
                    className="text-[#d8ff45]"
                  />
                  Kumasi, Ghana
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}