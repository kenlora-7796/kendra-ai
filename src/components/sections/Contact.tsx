"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
} from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#09090a] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[-14rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[130px]" />
            <div className="absolute bottom-[-15rem] right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/[0.06] blur-[130px]" />
          </div>

          <div className="relative">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              Let&apos;s build something useful
            </p>

            <h2 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
              Designing what AI
              <span className="text-gradient"> becomes next.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
              I&apos;m interested in AI product design, product building,
              intelligent workflows, and opportunities to create better
              software experiences.
            </p>

            <a
              href="mailto:kendra.avery14@gmail.com?subject=Let%27s%20Talk%20About%20an%20AI%20Product%20Opportunity"
              className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
            >
              <Mail size={16} />
              Start a conversation

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <div className="mt-12 flex flex-wrap gap-3 border-t border-white/[0.07] pt-8">
              <a
                href="https://www.linkedin.com/in/kendra-avery-741701187"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 text-xs font-medium text-zinc-400 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-white"
              >
                LinkedIn

                <ArrowUpRight
                  size={13}
                  className="opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="https://github.com/kenlora-7796"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 text-xs font-medium text-zinc-400 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-white"
              >
                GitHub

                <ArrowUpRight
                  size={13}
                  className="opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="/resume/Kendra-Liddell-Resume.pdf"
                download="Kendra-Liddell-Resume.pdf"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 text-xs font-medium text-zinc-400 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-white"
              >
                <Download size={14} />
                Résumé

                <ArrowUpRight
                  size={13}
                  className="opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <div className="mt-10 flex flex-col gap-2 text-xs text-zinc-600 sm:flex-row sm:items-center sm:gap-4">
              <span>Kendra Liddell</span>
              <span className="hidden sm:inline">•</span>
              <span>AI Product Designer · Product Builder</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
