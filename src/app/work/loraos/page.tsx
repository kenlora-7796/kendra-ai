"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Fuel,
  Map,
  Navigation,
  ReceiptText,
  Route,
  Sparkles,
  Truck,
  WalletCards,
  Workflow,
} from "lucide-react";

const productPillars = [
  {
    icon: Route,
    title: "Route Intelligence",
    description:
      "Bring route planning and operational context into the same workspace where an owner-operator evaluates the business side of a load.",
  },
  {
    icon: WalletCards,
    title: "Financial Intelligence",
    description:
      "Connect revenue and operating costs so profitability can be evaluated beyond the gross amount shown on a load.",
  },
  {
    icon: Workflow,
    title: "Operations Assistance",
    description:
      "Design around the recurring work of operating a truck: routes, loads, expenses, records, and business decisions.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Evaluate",
    description:
      "Start with the load and understand its revenue, distance, route, and operating context.",
    icon: Calculator,
  },
  {
    number: "02",
    title: "Route",
    description:
      "Bring route intelligence into the workflow so operational decisions are connected to financial decisions.",
    icon: Navigation,
  },
  {
    number: "03",
    title: "Track",
    description:
      "Capture the operating expenses that determine whether a load and week are actually profitable.",
    icon: ReceiptText,
  },
  {
    number: "04",
    title: "Understand",
    description:
      "Translate load and expense information into useful profitability and break-even insights.",
    icon: WalletCards,
  },
  {
    number: "05",
    title: "Improve",
    description:
      "Use accumulated operating information to support better decisions across future loads and weeks.",
    icon: Sparkles,
  },
];

const capabilities = [
  "Route Intelligence",
  "AI CFO",
  "Financial Intelligence",
  "Load Profitability",
  "Weekly Profitability",
  "Break-even Analysis",
  "Load History",
  "Save Analysis",
  "Fuel Cost Workflows",
  "Expense Categories",
  "Responsive Workspace",
  "Feedback Workflow",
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

function LoraPreview() {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#08080a] shadow-2xl shadow-black/60">
      <div className="flex h-11 items-center border-b border-white/[0.07] px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>

        <div className="mx-auto flex items-center gap-2 text-[10px] text-zinc-600">
          <Truck size={11} />
          LORAOS
        </div>
      </div>

      <div className="grid min-h-[440px] grid-cols-[72px_1fr] sm:grid-cols-[175px_1fr]">
        <aside className="border-r border-white/[0.06] bg-white/[0.015] p-3 sm:p-4">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
              <Truck size={14} />
            </div>

            <span className="hidden text-xs font-medium text-zinc-300 sm:block">
              LoraOS
            </span>
          </div>

          <div className="space-y-1.5">
            {[
              ["Route", Map],
              ["Profit", WalletCards],
              ["Fuel", Fuel],
              ["Loads", Route],
            ].map(([label, Icon], index) => {
              const ItemIcon = Icon as typeof Map;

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
              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-300/70">
                Route Intelligence
              </p>

              <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-white">
                Load Analysis
              </h3>

              <p className="mt-2 text-[10px] text-zinc-600">
                Understand the route and the business behind it.
              </p>
            </div>

            <span className="flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/[0.05] px-2.5 py-1.5 text-[9px] text-emerald-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Analysis ready
            </span>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["$2.31", "Revenue / mile"],
              ["$1.47", "Cost / mile"],
              ["$0.84", "Margin / mile"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <p className="text-sm font-medium text-zinc-200">
                  {value}
                </p>

                <p className="mt-1 text-[9px] text-zinc-600">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-medium text-zinc-300">
                  Load route
                </p>

                <p className="mt-1 text-[9px] text-zinc-600">
                  Route profitability
                </p>
              </div>

              <Navigation size={15} className="text-emerald-300" />
            </div>

            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
              <div className="h-full w-[72%] rounded-full bg-emerald-300/70" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/[0.05] bg-black/20 p-3">
                <p className="text-[9px] text-zinc-600">
                  Estimated fuel
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  Calculated
                </p>
              </div>

              <div className="rounded-lg border border-white/[0.05] bg-black/20 p-3">
                <p className="text-[9px] text-zinc-600">
                  Load outlook
                </p>
                <p className="mt-1 text-xs text-emerald-300">
                  Profitable
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoraOSCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="noise" />

      <div className="pointer-events-none fixed inset-0">
        <div className="grid-background absolute inset-0 opacity-50" />

        <div className="absolute left-1/2 top-[-25rem] h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[160px]" />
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
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-200">
                AI Operations
              </span>

              <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Closed Alpha
              </span>
            </div>

            <h1 className="mt-8 max-w-5xl text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-white">
              LoraOS
            </h1>

            <p className="mt-8 max-w-3xl text-xl leading-8 tracking-[-0.02em] text-zinc-300 sm:text-2xl sm:leading-9">
              An AI-powered operating workspace designed to help independent
              truckers understand routes, costs, profitability, and the
              business behind every load.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", "Product Design + Build"],
              ["Product", "AI Operations Platform"],
              ["User", "Owner-Operators"],
              ["Stage", "Closed Alpha"],
            ].map(([label, value]) => (
              <div key={label} className="bg-[#080809] p-5">
                <p className="text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                  {label}
                </p>

                <p className="mt-2 text-sm text-zinc-300">
                  {value}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-16">
            <LoraPreview />
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              The problem
            </p>
          </Reveal>

          <Reveal>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Driving the truck is only part of the job.
              <span className="text-zinc-600">
                {" "}Running the business is the other.
              </span>
            </h2>

            <div className="mt-8 max-w-2xl space-y-5 text-sm leading-7 text-zinc-400 sm:text-base">
              <p>
                Independent truckers make decisions across loads, fuel,
                routes, maintenance, recurring expenses, and profitability.
                Those decisions are often spread across disconnected tools and
                manual calculations.
              </p>

              <p>
                LoraOS explores what happens when those operational and
                financial workflows are brought into one intelligent product
                experience.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              Product strategy
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              Connect the road
              <span className="text-zinc-600">
                {" "}to the economics.
              </span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {productPillars.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 20,
                    }}
                    className="h-full rounded-[1.5rem] border border-white/[0.07] bg-white/[0.025] p-7"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-emerald-300">
                      <Icon size={18} />
                    </div>

                    <h3 className="mt-8 text-lg font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-zinc-500">
                      {item.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/[0.06] py-24 sm:py-32">
        <div className="container-shell">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              Experience
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Make each load part of a bigger business picture.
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
                      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-zinc-500 transition-colors group-hover:text-emerald-300">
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
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              What I built
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              An operating layer for independent trucking.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-500">
              The product combines route intelligence with financial analysis
              so operational decisions and business performance can live in
              the same system.
            </p>
          </Reveal>

          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5"
                >
                  <Check
                    size={13}
                    className="shrink-0 text-emerald-300"
                  />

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
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              Outcome
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">
              From trucking workflow
              <span className="text-gradient">
                {" "}to an intelligent operating system.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              LoraOS reached closed alpha with route intelligence, financial
              intelligence, profitability analysis, break-even workflows, load
              history, saved analysis, responsive views, and a foundation for
              broader AI-assisted owner-operator operations.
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
