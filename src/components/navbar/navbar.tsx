"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Projects",
    href: "#projects",
  },
  {
    label: "Education",
    href: "#education",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/8 bg-[#08090b]/90 backdrop-blur-xl"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav className="container flex h-20 items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          onClick={closeMenu}
          className="group text-2xl font-semibold tracking-tighter text-[#d8ff45]"
          aria-label="Dadje home"
        >
          <span className="text-white transition-colors group-hover:text-[#d8ff45]">
            Dadje
          </span>
          .
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm text-(--muted) transition-colors duration-200 hover:text-white"
              style={{ color: "##8d929b"}}
            >
              {item.label}

              <span 
                className="absolute bottom-0 left-0 h-px w-0 bg-[#d8ff45] transition-all duration-200 hover:w-full" 
                style={{ color: "##8d929b"}}
              />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/resume/David-Assemien-Adje-CV.pdf"
            download="David-Assemien-Adje-CV.pdf"
            className="text-sm text-white/45 transition-colors hover:text-white"
          >
            CV
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-white/70 transition-all duration-200 hover:border-[#d8ff45]/40 hover:text-[#d8ff45]"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobile button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="rounded-lg border border-white/10 p-2 text-white transition-colors hover:border-white/20 md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        className={[
          "overflow-hidden border-t border-white/6 bg-[#08090b] transition-all duration-300 md:hidden",
          isOpen
            ? "max-h-100 opacity-100"
            : "max-h-0 border-transparent opacity-0",
        ].join(" ")}
      >
        <div className="container flex flex-col py-3">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-white/6 py-4 text-sm text-white/55 last:border-b-0 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}