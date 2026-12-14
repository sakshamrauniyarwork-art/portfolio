import { motion } from "framer-motion";
import Marquee from "../components/Marquee";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

const ticker = [
  "CREATIVE DEVELOPER",
  "CS STUDENT",
  "AI CURIOUS",
  "KATHMANDU, NEPAL",
  "OPEN FOR WORK",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden bg-paper pt-24"
    >
      {/* faint column rules */}
      <div className="pointer-events-none absolute inset-0 paper-lines opacity-70" />

      {/* corner meta */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted sm:px-6">
        <span>Portfolio — Vol. 01</span>
        <span className="hidden sm:block">Est. 2026</span>
        <span>27.7172° N, 85.3240° E</span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-4 py-10 sm:px-6"
      >
        <div className="grid items-end gap-8 lg:grid-cols-[1.55fr_1fr]">
          {/* Headline block */}
          <div>
            <motion.div variants={item} className="mb-5 flex items-center gap-3">
              <span className="h-3 w-3 bg-vermilion" />
              <span className="font-mono text-[11px] uppercase tracking-[0.24em]">
                Aspiring CS Student &amp; Creative Developer
              </span>
            </motion.div>

            <h1 className="font-display font-semibold leading-[0.8] tracking-[-0.03em]">
              <motion.span variants={item} className="block text-[clamp(3.4rem,12vw,11rem)]">
                Sakchyam
              </motion.span>
              <motion.span
                variants={item}
                className="text-outline block text-[clamp(3.4rem,12vw,11rem)]"
              >
                Rauniyar
              </motion.span>
            </h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
            >
              Motivated student pursuing Computer Science, fascinated by technology
              and AI. I turn ideas into working projects — one build at a time.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                data-cursor="hover"
                className="group inline-flex items-center gap-3 border-2 border-ink bg-ink px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-lime shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
              >
                View Work
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                data-cursor="hover"
                className="inline-flex items-center gap-3 border-2 border-ink bg-paper px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg hover:bg-lime"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Info panel */}
          <motion.aside
            variants={item}
            className="relative border-2 border-ink bg-paper-2 shadow-brutal-lg"
          >
            {/* sticker */}
            <div className="absolute -right-4 -top-5 rotate-6 border-2 border-ink bg-vermilion px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper shadow-brutal">
              Open for work ✦
            </div>

            <div className="grid grid-cols-2 divide-x-2 divide-ink border-b-2 border-ink">
              <div className="p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Base
                </p>
                <p className="mt-1 font-display text-lg">Kathmandu, NP</p>
              </div>
              <div className="p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Focus
                </p>
                <p className="mt-1 font-display text-lg">Web &amp; AI</p>
              </div>
            </div>

            <div className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Currently
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Learning, building personal projects, and exploring how AI can make
                everyday work better.
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x-2 divide-ink border-t-2 border-ink">
              {[
                { n: "3.25", l: "GPA" },
                { n: "02", l: "Builds" },
                { n: "∞", l: "Curiosity" },
              ].map((s) => (
                <div key={s.l} className="p-3 text-center">
                  <p className="font-display text-xl font-semibold">{s.n}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>

        {/* bottom row */}
        <motion.div
          variants={item}
          className="mt-10 flex items-center justify-between border-t-2 border-ink pt-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Scroll to explore
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="font-mono text-sm"
          >
            ↓
          </motion.span>
        </motion.div>
      </motion.div>

      {/* ticker */}
      <Marquee
        items={ticker}
        className="relative z-10 bg-lime font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
        itemClassName="py-2.5"
      />
    </section>
  );
}