"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  BrainCircuit,
  Code2,
  Search,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand the problem.",
    description:
      "Clarify the user, the workflow, the constraints, and what the product actually needs to accomplish.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Turn complexity into clarity.",
    description:
      "Structure information, interactions, states, and flows around the way people need to use the product.",
    icon: Boxes,
  },
  {
    number: "03",
    title: "Architect",
    subtitle: "Define the intelligence.",
    description:
      "Map where AI adds value, what context it needs, how the system should behave, and where humans stay in control.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Build",
    subtitle: "Make the experience real.",
    description:
      "Use modern development tools and AI-assisted engineering to translate the product system into functional software.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Refine",
    subtitle: "Test. Learn. Improve.",
    description:
      "Evaluate the working experience, identify friction, improve the system, and move the product toward release.",
    icon: Sparkles,
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative z-10 border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              How I build
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl">
              From an ambiguous idea
              <br />
              <span className="text-gradient">
                to a working product.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
              I treat design and implementation as connected parts of the same
              product process. Each stage reduces uncertainty and moves the
              experience closer to something people can actually use.
            </p>
          </div>
        </motion.div>

        <div className="mt-20">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid gap-6 border-t border-white/[0.07] py-8 sm:grid-cols-[70px_1fr] lg:grid-cols-[90px_0.7fr_1.3fr] lg:items-center lg:py-10"
              >
                <span className="font-mono text-[10px] text-zinc-700">
                  {step.number}
                </span>

                <div>
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-zinc-500 transition-all duration-300 group-hover:border-violet-400/20 group-hover:text-violet-300">
                    <Icon size={17} />
                  </div>

                  <h3 className="text-xl font-medium tracking-[-0.035em] text-zinc-200">
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-600">
                    {step.subtitle}
                  </p>
                </div>

                <p className="max-w-xl text-sm leading-7 text-zinc-500 sm:col-start-2 lg:col-start-auto">
                  {step.description}
                </p>
              </motion.article>
            );
          })}

          <div className="border-t border-white/[0.07]" />
        </div>
      </div>
    </section>
  );
}
