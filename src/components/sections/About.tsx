"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Layers3,
  PenTool,
  Sparkles,
} from "lucide-react";

const disciplines = [
  {
    icon: PenTool,
    label: "Product Design",
  },
  {
    icon: BrainCircuit,
    label: "AI Systems",
  },
  {
    icon: Layers3,
    label: "UX Architecture",
  },
  {
    icon: Sparkles,
    label: "AI-Assisted Engineering",
  },
];

const toolkit = [
  "Product Strategy",
  "UX Design",
  "Interaction Design",
  "Design Systems",
  "AI Workflows",
  "Agentic AI",
  "Prototyping",
  "Next.js",
  "React",
  "TypeScript",
];

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="container-shell">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              About
            </p>

            <div className="mt-8 hidden h-px w-20 bg-gradient-to-r from-violet-400/70 to-transparent lg:block" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.75,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl">
              Designer thinking.
              <br />
              <span className="text-zinc-600">
                Builder execution.
              </span>
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-8 text-zinc-300">
                I work at the intersection of product design, artificial
                intelligence, UX systems, and software creation. I focus on
                turning complicated workflows into products that feel clear,
                intentional, and useful.
              </p>

              <p className="text-sm leading-7 text-zinc-500">
                My process extends beyond static screens. I define the product,
                structure the experience, think through how the AI should
                behave, and use AI-assisted engineering to translate those
                decisions into functional software that can be tested and
                improved.
              </p>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
              {disciplines.map((discipline) => {
                const Icon = discipline.icon;

                return (
                  <div
                    key={discipline.label}
                    className="group flex items-center gap-4 bg-[#080809] p-5 transition-colors hover:bg-[#0c0c0e]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-zinc-500 transition-colors group-hover:text-violet-300">
                      <Icon size={16} />
                    </div>

                    <span className="text-sm text-zinc-300">
                      {discipline.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-12">
              <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-600">
                Working across
              </p>

              <div className="flex flex-wrap gap-2">
                {toolkit.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 py-2 text-[11px] text-zinc-500 transition-colors hover:border-violet-400/20 hover:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#process"
              className="group mt-12 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              See how I work

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
