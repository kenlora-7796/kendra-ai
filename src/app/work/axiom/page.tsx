"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BrainCircuit,
  Check,
  Code2,
  FolderGit2,
  LockKeyhole,
  MessageSquare,
  Monitor,
  Sparkles,
  TerminalSquare,
  Workflow,
} from "lucide-react";

const principles = [
  {
    icon: BrainCircuit,
    title: "Repository-aware",
    description:
      "AI assistance starts with understanding the software project instead of treating every prompt as isolated context.",
  },
  {
    icon: LockKeyhole,
    title: "Local-first",
    description:
      "Core repository workflows are designed around a desktop experience and local services rather than requiring the codebase to live inside a hosted AI product.",
  },
  {
    icon: Workflow,
    title: "Human approval",
    description:
      "The product direction keeps developers in control by making AI part of an inspectable workflow rather than an invisible autonomous layer.",
  },
];

const capabilities = [
  "Repository Intelligence",
  "AI-assisted project understanding",
  "Repository dashboard",
  "AI Chat",
  "Prompt Library",
  "Recent repository state",
  "Desktop onboarding",
  "Bring-your-own API key",
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "Inspect the repository and establish enough context for the AI system to reason about the project.",
  },
  {
    number: "02",
    title: "Orient",
    description:
      "Surface project structure, language, scripts, repository health, and useful entry points in a comprehensible workspace.",
  },
  {
    number: "03",
    title: "Collaborate",
    description:
      "Give the user AI chat and reusable prompts while preserving repository context and developer control.",
  },
  {
    number: "04",
    title: "Act",
    description:
      "Move toward safe AI-assisted software workflows where changes can be planned, reviewed, and approved by the human.",
  },
];

const stack = [
  "Electron",
  "React",
  "TypeScript",
  "Vite",
  "Local Desktop API",
  "OpenAI API",
];

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AxiomInterface() {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#08080a] shadow-2xl shadow-black/60">
      <div className="flex h-11 items-center border-b border-white/[0.07] px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>

        <div className="mx-auto flex items-center gap-2 text-[10px] text-zinc-600">
          <Sparkles size={11} />
          AXIOM COMMUNITY
        </div>
      </div>

      <div className="grid min-h-[430px] grid-cols-[72px_1fr] sm:grid-cols-[170px_1fr]">
        <aside className="border-r border-white/[0.06] bg-white/[0.015] p-3 sm:p-4">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
              <Bot size={14} />
            </div>

            <span className="hidden text-xs font-medium text-zinc-300 sm:block">
              Axiom
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              ["Dashboard", Monitor],
              ["Repository", FolderGit2],
              ["AI Chat", MessageSquare],
              ["Prompts", Sparkles],
            ].map(([label, Icon], index) => {
              const ItemIcon = Icon as typeof Monitor;

              return (
                <div
                  key={label as string}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2.5 ${
                    index === 0
                      ? "bg-white/[0.06] text-zinc-200"
                      : "text-zinc-600"
                  }`}
                >
                  <ItemIcon size={13} />

                  <span className="hidden text-[10px] sm:block">
                    {label as string}
                  </span>
                </div>
              );
            })}
          </div>
        </aside>

        <div className="p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-violet-300/70">
                Repository Intelligence
              </p>

              <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-white">
                Project Overview
              </h3>

              <p className="mt-2 text-[10px] text-zinc-600">
                owner-operator-copilot-os
              </p>
            </div>

            <span className="flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/[0.05] px-2.5 py-1.5 text-[9px] text-emerald-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Healthy
            </span>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["220", "Files"],
              ["85", "Directories"],
              ["TypeScript", "Primary language"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <p className="text-sm font-medium text-zinc-200">{value}</p>
                <p className="mt-1 text-[9px] text-zinc-600">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="flex items-center gap-2">
              <BrainCircuit size={14} className="text-violet-300" />

              <span className="text-[10px] font-medium text-zinc-300">
                Repository Summary
              </span>
            </div>

            <p className="mt-4 max-w-xl text-[10px] leading-5 text-zinc-500">
              Next.js application using TypeScript with development, build,
              start, and lint workflows detected. Repository structure is
              available to Axiom for contextual project assistance.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["dev", "build", "start", "lint"].map((script) => (
                <span
                  key={script}
                  className="rounded-md border border-white/[0.06] bg-black/30 px-2 py-1 font-mono text-[9px] text-zinc-500"
                >
                  npm run {script}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AxiomCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="noise" />

      <div className="pointer-events-none fixed inset-0">
        <div className="grid-background absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-[-25rem] h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[160px]" />
      </div>

      <nav className="relative z-20">
        <div className="container-shell flex h-20 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
            />
            Kendra AI
          </Link>

          <span className="text-xs text-zinc-600">
            Product Case Study
          </span>
        </div>
      </nav>

      <section className="relative z-10 pb-24 pt-20 sm:pt-28">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-violet-200">
                Flagship Product
              </span>

              <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Closed Alpha
              </span>
            </div>

            <h1 className="mt-8 max-w-5xl text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-white">
              Axiom
            </h1>

            <p className="mt-8 max-w-3xl text-xl leading-8 tracking-[-0.02em] text-zinc-300 sm:text-2xl sm:leading-9">
              An AI-powered workspace designed to help people understand,
              navigate, and build software with repository-aware intelligence.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", "Product Design + Build"],
              ["Product", "AI Developer Workspace"],
              ["Platform", "Desktop"],
              ["Stage", "Closed Alpha"],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#080809] p-5">
                <p className="text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                  {label}
                </p>
                <p className="mt-2 text-sm text-zinc-300">{value}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-16">
            <AxiomInterface />
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
              The problem
            </p>
          </Reveal>

          <Reveal>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              AI can generate code.
              <span className="text-zinc-600">
                {" "}Understanding the software around that code is harder.
              </span>
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-sm leading-7 text-zinc-400 sm:text-base">
              <p>
                Modern software projects contain hundreds of files,
                dependencies, scripts, architectural decisions, and
                relationships. Useful AI assistance requires more than a
                disconnected prompt box.
              </p>

              <p>
                Axiom explores a different product model: give AI enough
                repository context to help users understand the project while
                keeping the human developer at the center of the workflow.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
              Product strategy
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Intelligence without removing control.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <Reveal key={principle.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 20,
                    }}
                    className="h-full rounded-[1.5rem] border border-white/[0.07] bg-white/[0.025] p-7"
                  >
                    <span className="font-mono text-[10px] text-zinc-700">
                      0{index + 1}
                    </span>

                    <div className="mt-12 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-violet-300">
                      <Icon size={18} />
                    </div>

                    <h3 className="mt-6 text-lg font-medium">
                      {principle.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-zinc-500">
                      {principle.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
              Experience architecture
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              From repository to useful context.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-500">
              The experience is structured around progressively building
              understanding before asking the user to rely on AI assistance.
            </p>
          </Reveal>

          <div className="space-y-3">
            {process.map((item) => (
              <Reveal key={item.number}>
                <div className="grid grid-cols-[45px_1fr] gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:grid-cols-[55px_150px_1fr] sm:items-center">
                  <span className="font-mono text-[10px] text-zinc-700">
                    {item.number}
                  </span>

                  <h3 className="text-sm font-medium text-zinc-200">
                    {item.title}
                  </h3>

                  <p className="col-start-2 text-xs leading-5 text-zinc-500 sm:col-start-auto">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
                What I built
              </p>

              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                Product thinking translated into working software.
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5"
                >
                  <Check size={13} className="shrink-0 text-violet-300" />
                  <span className="text-xs text-zinc-400">
                    {capability}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-16 overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-[#080809]">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              <div className="border-b border-white/[0.06] p-7 lg:border-b-0 lg:border-r lg:p-10">
                <TerminalSquare size={22} className="text-violet-300" />

                <h3 className="mt-7 text-2xl font-medium tracking-[-0.04em]">
                  Desktop architecture
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-500">
                  Axiom Community uses a desktop application architecture with
                  a local service layer to support repository-aware product
                  experiences.
                </p>
              </div>

              <div className="p-7 lg:p-10">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {stack.map((technology) => (
                    <div
                      key={technology}
                      className="flex min-h-20 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center text-xs text-zinc-400"
                    >
                      {technology}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-violet-400/10 bg-violet-400/[0.04] p-4">
                  <Code2 size={15} className="shrink-0 text-violet-300" />

                  <p className="font-mono text-[10px] leading-5 text-zinc-500">
                    Local Desktop API · 127.0.0.1:4318
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
              Outcome
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
              From concept to
              <span className="text-gradient"> closed alpha.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              Axiom progressed into a functioning desktop product with
              onboarding, repository intelligence, AI workflows, reusable
              prompts, local services, and an installable Community alpha.
              The project demonstrates an end-to-end approach that connects
              product strategy, UX decisions, system design, and implementation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-24 sm:py-32">
        <div className="container-shell">
          <Reveal>
            <Link
              href="/#work"
              className="group flex items-center justify-between rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-7 transition-colors hover:bg-white/[0.04] sm:p-10"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                  Back to
                </p>

                <p className="mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                  Selected Work
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04]">
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.06] py-8">
        <div className="container-shell flex flex-col gap-3 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Kendra AI</span>
          <span>AI Product Design · Product Building</span>
        </div>
      </footer>
    </main>
  );
}

