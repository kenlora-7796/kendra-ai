"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Check,
  FileCheck2,
  FileText,
  FolderArchive,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Upload,
  Workflow,
} from "lucide-react";

const workflow = [
  {
    number: "01",
    title: "Upload",
    description:
      "Start from the consumer's credit-report information and bring the dispute workflow into one guided workspace.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Review",
    description:
      "Move through accounts and inquiries in a structured review experience instead of forcing users to interpret everything at once.",
    icon: SearchCheck,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Turn selected items and user-provided information into an organized dispute case.",
    icon: Workflow,
  },
  {
    number: "04",
    title: "Verify",
    description:
      "Use consumer certifications and review states to keep the user involved before documents are finalized.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Package",
    description:
      "Bring letters and case materials together into a clear completion workflow.",
    icon: FolderArchive,
  },
];

const capabilities = [
  "Authenticated Command Center",
  "Secure Account Access",
  "Upload Workspace",
  "Credit Report Review",
  "Interactive Account Review",
  "Inquiry Review",
  "Dispute Case Builder",
  "Consumer Certifications",
  "Personalized Dispute Letters",
  "Dispute Package Builder",
  "Saved Case Management",
  "Progress Tracking",
  "User-Isolated Data Persistence",
  "Password Recovery",
];

const principles = [
  {
    title: "Guided over generic",
    description:
      "The experience uses a structured product workflow rather than dropping the user into an empty AI chat box.",
  },
  {
    title: "Human review",
    description:
      "Important selections and certifications remain visible to the consumer instead of being hidden behind automation.",
  },
  {
    title: "Complexity reduction",
    description:
      "The interface breaks a multi-step dispute process into understandable stages, states, and next actions.",
  },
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

function ProductPreview() {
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
          CREDITRESOLVE AI
        </div>
      </div>

      <div className="grid min-h-[430px] grid-cols-[72px_1fr] sm:grid-cols-[175px_1fr]">
        <aside className="border-r border-white/[0.06] bg-white/[0.015] p-3 sm:p-4">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
              <ShieldCheck size={14} />
            </div>

            <span className="hidden text-xs font-medium text-zinc-300 sm:block">
              CreditResolve
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              ["Dashboard", FileCheck2],
              ["Reports", FileText],
              ["Review", SearchCheck],
              ["Cases", FolderArchive],
            ].map(([label, Icon], index) => {
              const ItemIcon = Icon as typeof FileCheck2;

              return (
                <div
                  key={label as string}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2.5 ${
                    index === 2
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
          <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
            Credit Report Review
          </p>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h3 className="text-xl font-medium tracking-[-0.03em] text-white">
                Review your accounts
              </h3>
              <p className="mt-2 text-[10px] text-zinc-600">
                Work through each item before building your case.
              </p>
            </div>

            <span className="w-fit rounded-full border border-cyan-400/10 bg-cyan-400/[0.05] px-2.5 py-1.5 text-[9px] text-cyan-300/70">
              Step 2 of 5
            </span>
          </div>

          <div className="mt-8 space-y-3">
            {[
              ["Account review", "In progress"],
              ["Inquiry review", "Ready"],
              ["Consumer certifications", "Pending"],
            ].map(([title, status], index) => (
              <div
                key={title}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      index === 0
                        ? "bg-cyan-400/10 text-cyan-300"
                        : "bg-white/[0.03] text-zinc-600"
                    }`}
                  >
                    {index === 0 ? (
                      <BrainCircuit size={13} />
                    ) : (
                      <Check size={13} />
                    )}
                  </div>

                  <span className="text-[10px] text-zinc-300">{title}</span>
                </div>

                <span className="text-[9px] text-zinc-600">{status}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
            <p className="text-[10px] font-medium text-zinc-300">
              Guided review
            </p>

            <p className="mt-3 max-w-xl text-[10px] leading-5 text-zinc-500">
              CreditResolve organizes the workflow into reviewable stages so
              the consumer can understand what is happening and decide how to
              proceed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreditResolveCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="noise" />

      <div className="pointer-events-none fixed inset-0">
        <div className="grid-background absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-[-25rem] h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />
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

          <span className="text-xs text-zinc-600">Product Case Study</span>
        </div>
      </nav>

      <section className="relative z-10 pb-24 pt-20 sm:pt-28">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-200">
                AI Consumer Workflow
              </span>

              <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Product Build
              </span>
            </div>

            <h1 className="mt-8 max-w-5xl text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-white">
              CreditResolve AI
            </h1>

            <p className="mt-8 max-w-3xl text-xl leading-8 tracking-[-0.02em] text-zinc-300 sm:text-2xl sm:leading-9">
              A closed-alpha AI-assisted credit accuracy platform that turns
              complex credit-report review and dispute preparation into a
              structured, consumer-controlled workflow.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", "Product Design + Build"],
              ["Product", "Consumer Fintech Workflow"],
              ["Platform", "Web"],
              ["Stage", "Closed Alpha - v0.4.0"],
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
            <ProductPreview />
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              The problem
            </p>
          </Reveal>

          <Reveal>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              The process contains too much complexity
              <span className="text-zinc-600">
                {" "}for an experience that already feels stressful.
              </span>
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-sm leading-7 text-zinc-400 sm:text-base">
              <p>
                Credit-report disputes can require consumers to move between
                reports, accounts, inquiries, supporting information, letters,
                and completion steps.
              </p>

              <p>
                The product challenge was to organize that complexity into a
                guided experience where the user can see progress, understand
                the next action, and remain involved in the decisions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              Product strategy
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Build a workflow,
              <span className="text-zinc-600"> not just an AI prompt.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {principles.map((principle, index) => (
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

                  <h3 className="mt-14 text-lg font-medium">
                    {principle.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {principle.description}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              Experience
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              One clear path through the dispute workflow.
            </h2>
          </Reveal>

          <div className="mt-16">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number}>
                  <div className="group grid gap-6 border-t border-white/[0.07] py-8 sm:grid-cols-[60px_1fr] lg:grid-cols-[80px_220px_1fr] lg:items-center">
                    <span className="font-mono text-[10px] text-zinc-700">
                      {step.number}
                    </span>

                    <div>
                      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-zinc-500 transition-colors group-hover:text-cyan-300">
                        <Icon size={16} />
                      </div>

                      <h3 className="text-lg font-medium text-zinc-200">
                        {step.title}
                      </h3>
                    </div>

                    <p className="max-w-2xl text-sm leading-7 text-zinc-500 sm:col-start-2 lg:col-start-auto">
                      {step.description}
                    </p>
                  </div>

                  {index === workflow.length - 1 && (
                    <div className="border-t border-white/[0.07]" />
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              What I built
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              A connected product flow from review to completion.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-500">
              The first product milestone established the core experience
              architecture and connected the major stages required to move a
              user through a dispute case.
            </p>
          </Reveal>

          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5"
                >
                  <Check size={13} className="shrink-0 text-cyan-300" />
                  <span className="text-xs text-zinc-400">
                    {capability}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
              Outcome
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
              A complex process became
              <span className="text-gradient"> a product system.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              CreditResolve AI reached Closed Alpha v0.4.0 as an authenticated,
              end-to-end consumer credit dispute platform. The product now
              supports credit report review, account and inquiry analysis,
              consumer-confirmed dispute cases, personalized letter generation,
              downloadable dispute packages, saved case management, progress
              tracking, account recovery, and user-isolated data persistence.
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
          <span>AI Product Design ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Product Building</span>
        </div>
      </footer>
    </main>
  );
}
