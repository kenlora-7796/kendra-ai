"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Layers3,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { capabilities } from "@/data/portfolio";

const capabilityIcons = {
  "ai-product-design": WandSparkles,
  "product-systems": Layers3,
  "ai-assisted-building": Sparkles,
};

export function Hero() {
  return (
    <section id="top" className="relative z-10">
      <div className="container-shell flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center pb-20 pt-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3.5 py-2 text-xs font-medium text-violet-200"
        >
          <Sparkles size={14} />

          <span>AI Product Designer · Product Builder</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-5xl text-balance text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.07em] text-white"
        >
          I design products
          <br />

          <span className="text-gradient">
            for the AI era.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            delay: 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 max-w-2xl text-balance text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8"
        >
          I turn complex ideas into intelligent, human-centered products —
          combining product strategy, UX design, AI systems, and AI-assisted
          engineering to move from concept to working software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#work"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
          >
            Explore my work

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <a
            href="#about"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-6 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:bg-white/[0.08]"
          >
            About me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.55,
          }}
          className="mt-20 grid w-full max-w-5xl gap-px overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.08] text-left md:grid-cols-3"
        >
          {capabilities.map((capability) => {
            const Icon =
              capabilityIcons[
                capability.id as keyof typeof capabilityIcons
              ];

            return (
              <div
                key={capability.id}
                className="group relative bg-[#090909]/95 p-7 transition-colors duration-300 hover:bg-[#0d0d0e]"
              >
                <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition-colors duration-300 group-hover:text-violet-300">
                  <Icon size={18} />
                </div>

                <h2 className="text-sm font-medium tracking-[-0.02em] text-white">
                  {capability.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {capability.description}
                </p>
              </div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.75,
          }}
          className="mt-10 flex items-center gap-2 text-xs text-zinc-600"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />

            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>

          Available for AI product opportunities
        </motion.div>
      </div>
    </section>
  );
}

