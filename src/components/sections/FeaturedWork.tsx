"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Code2,
  CreditCard,
  Route,
  Sparkles,
} from "lucide-react";

import { featuredProjects } from "@/data/portfolio";

const projectVisuals = {
  axiom: {
    number: "01",
    icon: Bot,
    eyebrow: "FLAGSHIP PRODUCT",
    gradient:
      "from-violet-500/20 via-fuchsia-500/5 to-cyan-400/10",
    glow: "bg-violet-500/20",
  },
  "creditresolve-ai": {
    number: "02",
    icon: CreditCard,
    eyebrow: "AI AUTOMATION",
    gradient:
      "from-cyan-400/15 via-blue-500/5 to-violet-500/10",
    glow: "bg-cyan-400/15",
  },
  loraos: {
    number: "03",
    icon: Route,
    eyebrow: "AI OPERATIONS",
    gradient:
      "from-emerald-400/15 via-cyan-500/5 to-violet-500/10",
    glow: "bg-emerald-400/15",
  },
};

function ProductMockup({ slug }: { slug: string }) {
  if (slug === "axiom") {
    return (
      <div className="relative mx-auto w-full max-w-[650px] overflow-hidden rounded-2xl border border-white/10 bg-[#08080a] shadow-2xl shadow-black/50">
        <div className="flex h-10 items-center border-b border-white/[0.07] px-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>

          <div className="mx-auto text-[10px] tracking-wide text-zinc-600">
            AXIOM
          </div>
        </div>

        <div className="grid min-h-[310px] grid-cols-[90px_1fr] sm:grid-cols-[145px_1fr]">
          <div className="border-r border-white/[0.06] bg-white/[0.015] p-3">
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-400/10 text-violet-300">
                <Sparkles size={12} />
              </div>

              <span className="hidden text-[10px] font-medium text-zinc-400 sm:block">
                Workspace
              </span>
            </div>

            <div className="space-y-2">
              {["Dashboard", "Repository", "AI Chat", "Prompts"].map(
                (item, index) => (
                  <div
                    key={item}
                    className={`rounded-md px-2 py-2 text-[9px] ${
                      index === 0
                        ? "bg-white/[0.06] text-zinc-200"
                        : "text-zinc-600"
                    }`}
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-violet-300/70">
                  Repository Intelligence
                </p>

                <h4 className="mt-2 text-base font-medium text-zinc-200">
                  Project Overview
                </h4>
              </div>

              <Code2 size={17} className="text-zinc-600" />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["220", "Files"],
                ["85", "Directories"],
                ["TypeScript", "Language"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3"
                >
                  <div className="text-xs font-medium text-zinc-300">
                    {value}
                  </div>

                  <div className="mt-1 text-[9px] text-zinc-600">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={12} className="text-violet-300" />

                <span className="text-[10px] font-medium text-zinc-400">
                  Axiom Intelligence
                </span>
              </div>

              <div className="space-y-2">
                <div className="h-1.5 w-[88%] rounded-full bg-white/[0.06]" />
                <div className="h-1.5 w-[72%] rounded-full bg-white/[0.05]" />
                <div className="h-1.5 w-[55%] rounded-full bg-white/[0.04]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[9px] text-emerald-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Repository healthy
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "creditresolve-ai") {
    return (
      <div className="mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/10 bg-[#08090b] p-5 shadow-2xl shadow-black/40 sm:p-7">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-cyan-300/70">
              Credit Intelligence
            </p>

            <h4 className="mt-2 text-base font-medium text-zinc-200">
              Dispute Workspace
            </h4>
          </div>

          <CreditCard size={18} className="text-zinc-600" />
        </div>

        <div className="space-y-3">
          {[
            ["Credit Report Review", "Complete", "100%"],
            ["Account Review", "In progress", "72%"],
            ["Dispute Builder", "Ready", "48%"],
          ].map(([title, status, width]) => (
            <div
              key={title}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-300">
                  {title}
                </span>

                <span className="text-[9px] text-zinc-600">
                  {status}
                </span>
              </div>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-cyan-300/50"
                  style={{ width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/10 bg-[#080a09] p-5 shadow-2xl shadow-black/40 sm:p-7">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-[9px] uppercase tracking-[0.18em] text-emerald-300/70">
            Owner-Operator Intelligence
          </p>

          <h4 className="mt-2 text-base font-medium text-zinc-200">
            Mission Control
          </h4>
        </div>

        <Route size={18} className="text-zinc-600" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          ["$6,240", "Weekly revenue"],
          ["$2.14", "Revenue / mile"],
          ["68%", "Profitability"],
          ["1,842", "Route miles"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
          >
            <div className="text-sm font-medium text-zinc-200">
              {value}
            </div>

            <div className="mt-1 text-[9px] text-zinc-600">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
        <div className="mb-4 flex items-center justify-between text-[9px] text-zinc-500">
          <span>Route Intelligence</span>
          <span className="text-emerald-300/70">Optimized</span>
        </div>

        <div className="relative h-20 overflow-hidden rounded-lg bg-white/[0.02]">
          <div className="absolute left-[10%] top-1/2 h-px w-[80%] -rotate-6 bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent" />

          <span className="absolute left-[18%] top-[55%] h-2 w-2 rounded-full border border-emerald-300 bg-[#080a09]" />
          <span className="absolute right-[18%] top-[35%] h-2 w-2 rounded-full border border-emerald-300 bg-[#080a09]" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  return (
    <section
      id="work"
      className="relative z-10 border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              Selected work
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
              Products designed to turn complexity into clarity.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-zinc-500">
            A selection of AI products spanning software engineering,
            financial workflows, and logistics operations — designed from
            product strategy through working software.
          </p>
        </motion.div>

        <div className="space-y-8">
          {featuredProjects.map((project, index) => {
            const visual =
              projectVisuals[
                project.slug as keyof typeof projectVisuals
              ];

            const Icon = visual.icon;

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#09090a]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${visual.gradient} opacity-60`}
                />

                <div
                  className={`absolute right-[10%] top-[10%] h-72 w-72 rounded-full ${visual.glow} blur-[130px]`}
                />

                <div className="relative grid min-h-[560px] lg:grid-cols-[0.85fr_1.15fr]">
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                    <div>
                      <div className="mb-12 flex items-center justify-between">
                        <span className="font-mono text-xs text-zinc-600">
                          {visual.number}
                        </span>

                        <span className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400">
                          {project.status}
                        </span>
                      </div>

                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300">
                        <Icon size={19} />
                      </div>

                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                        {visual.eyebrow}
                      </p>

                      <h3 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                        {project.name}
                      </h3>

                      <p className="mt-3 text-xs font-medium text-zinc-500">
                        {project.category}
                      </p>

                      <p className="mt-7 max-w-md text-sm leading-7 text-zinc-400">
                        {project.description}
                      </p>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="mt-10 flex w-fit items-center gap-2 text-sm font-medium text-zinc-300 transition-colors group-hover:text-white"
                    >
                      View case study

                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  <div className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
                    <motion.div
                      whileHover={{
                        y: -6,
                        scale: 1.01,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 20,
                      }}
                      className="w-full"
                    >
                      <ProductMockup slug={project.slug} />
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
