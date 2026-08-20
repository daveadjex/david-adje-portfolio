import { Navbar } from "@/components/navbar/navbar";
import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Skills } from "@/components/skills/skills";
import { Projects } from "@/components/projects/projects";
import { Education } from "@/components/education/education";
import { Contact } from "@/components/contact/contact";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08090b]">
      <div className="grid-background" />

      <div className="relative z-10">
        <Navbar />

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Education />

        <Contact />

        {/* Footer */}
        <footer className="border-t border-white/[0.06]">
          <div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-semibold tracking-[-0.04em] text-[#d8ff45]">
                Dadje<span className="text-white">.</span>
              </p>

              <p className="mt-1 text-xs text-white/25">
                David Assemien Adje · Software Developer
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://github.com/daveadjex"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-white/30 transition-colors hover:text-white"
              >
                GitHub
              </a>

              <a
                href="mailto:adjedavidcypher@gmail.com"
                className="text-xs text-white/30 transition-colors hover:text-white"
              >
                Email
              </a>

              <span className="text-xs text-white/20">
                © {new Date().getFullYear()} Dadje
              </span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}