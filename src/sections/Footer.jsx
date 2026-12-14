import { motion } from "framer-motion";
import Marquee from "../components/Marquee";

export default function Footer() {
  return (
    <footer className="relative border-t-2 border-ink bg-paper">
      <Marquee
        items={["LET'S BUILD SOMETHING", "OPEN FOR WORK", "SAY HELLO"]}
        separator="✦"
        className="bg-ink font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-lime"
        itemClassName="py-3"
        speed="34s"
      />

      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-14 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(2.6rem,9vw,8rem)] font-semibold leading-[0.82] tracking-[-0.03em]">
            Sakchyam
            <br />
            <span className="text-outline">Rauniyar</span>
          </h2>

          <div className="flex flex-col gap-4 sm:items-end">
            <a
              href="mailto:sakshamrauniyar.work@gmail.com"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 border-2 border-ink bg-lime px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
            >
              Get in touch
              <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
            <motion.a
              href="#hero"
              data-cursor="hover"
              whileHover={{ y: -3 }}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
            >
              Back to top <span className="text-vermilion">↑</span>
            </motion.a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t-2 border-ink pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Sakchyam Rauniyar</span>
          <span>Designed &amp; built with React · Tailwind · Framer Motion</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 bg-lime-dark" />
            Kathmandu, NP
          </span>
        </div>
      </div>
    </footer>
  );
}