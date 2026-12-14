import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const traits = ["Problem Solving", "Teamwork", "Communication", "Creativity", "Adaptability"];

const stats = [
  { n: "3.25", l: "GPA / Gr 11–12" },
  { n: "AI", l: "Enthusiast" },
  { n: "Web", l: "Developer" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative border-t-2 border-ink bg-paper">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        {/* Section head */}
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6"
        >
          <div className="flex items-start gap-4">
            <span className="mt-2 font-mono text-xs tracking-[0.2em] text-muted">01 /</span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
              A bit about
              <span className="text-outline ml-3">me.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Student · Builder · Curious about what's next
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Avatar card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden border-2 border-ink bg-paper-2 shadow-brutal-lg">
              {/* halftone corner */}
              <div className="absolute right-0 top-0 h-1/2 w-1/2 halftone opacity-40" />
              {/* rotating dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-ink"
              />
              {/* lime disc + monogram */}
              <div className="absolute left-1/2 top-1/2 flex h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-lime">
                <span className="font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none">
                  SR
                </span>
              </div>
              {/* wordmark strip */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-ink bg-paper px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span>Creative Developer</span>
                <span>NP</span>
              </div>
            </div>

            {/* sticker */}
            <div className="absolute -left-3 top-6 -rotate-6 border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-brutal">
              Class of 2026
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
            className="flex flex-col justify-center"
          >
            <motion.p variants={fadeUp} className="font-display text-xl leading-snug sm:text-2xl">
              I'm a motivated student aspiring to pursue a Bachelor's degree in
              Computer Science, with a strong interest in technology and artificial
              intelligence.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-ink-soft">
              I'm developing foundational programming and web-development skills
              through personal projects — including a habit tracker and a personal
              webpage. I'm eager to learn, solve problems, and build practical
              technology skills, always exploring what's next.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-2">
              {traits.map((t) => (
                <span
                  key={t}
                  className="border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:bg-lime"
                >
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 grid grid-cols-3 divide-x-2 divide-ink border-2 border-ink"
            >
              {stats.map((s) => (
                <div key={s.l} className="px-3 py-4">
                  <p className="font-display text-3xl font-semibold leading-none">{s.n}</p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {s.l}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}