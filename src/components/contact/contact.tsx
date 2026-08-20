"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FaGithub } from 'react-icons/fa';

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "adjedavidcypher@gmail.com",
    href: "mailto:adjedavidcypher@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "0547436571",
    href: "https://wa.me/233547436571",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0539858832",
    href: "tel:+233539858832",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/daveadjex",
    href: "https://github.com/daveadjex",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/6 py-28"
    >
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Main CTA */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#d8ff45]">
              05 / Contact
            </p>

            <h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-7xl">
              Let&apos;s build
              <br />
              <span className="text-white/30">
                something useful.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-7 text-white/40 sm:text-lg">
              I&apos;m currently open to part-time, internship,
              freelance and remote software development
              opportunities.
            </p>

            <a
              href="mailto:adjedavidcypher@gmail.com"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#d8ff45] px-6 py-3.5 text-sm font-semibold text-(--background) transition-transform hover:-translate-y-0.5"
              style={{color: "#000000"}}
            >
              Send me an email

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-(--background)"
              />
            </a>
          </div>

          {/* Contact methods */}
          <div className="space-y-3">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;

              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={
                    method.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    method.href.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                  initial={{
                    opacity: 0,
                    x: 20,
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
                    duration: 0.4,
                    delay: index * 0.07,
                  }}
                  className="group flex items-center gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.018] p-5 transition-all hover:border-white/[0.14]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/2">
                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      className="text-[#d8ff45]"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-white/25">
                      {method.label}
                    </p>

                    <p className="mt-1 truncate text-sm text-white/65">
                      {method.value}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="ml-auto shrink-0 text-white/15 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d8ff45]"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}