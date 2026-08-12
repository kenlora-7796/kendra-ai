import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505]">
      <div className="noise" />

      <div className="grid-background pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute left-1/2 top-[-18rem] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />

      <div className="pointer-events-none absolute right-[-12rem] top-[25rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[150px]" />

      <Navbar />

      <Hero />

      <FeaturedWork />

      <About />

      <Process />

      <Contact />

      <footer className="relative z-10 border-t border-white/[0.06] py-8">
        <div className="container-shell flex flex-col gap-3 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Kendra AI</span>

          <span>
            AI Product Design · UX Systems · Product Building
          </span>
        </div>
      </footer>
    </main>
  );
}
