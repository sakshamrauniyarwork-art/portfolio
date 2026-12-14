import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code2, Braces, FileCode, Palette, Lightbulb } from "lucide-react";

const skills = [
  { name: "Python", note: "Foundational", level: 62, icon: Code2 },
  { name: "JavaScript", note: "Web logic", level: 72, icon: Braces },
  { name: "HTML & CSS", note: "Structure & style", level: 82, icon: FileCode },
  { name: "AI Tools", note: "Efficient workflows", level: 85, icon: Brain },
  { name: "Web Design", note: "Layout & type", level: 76, icon: Palette },
  { name: "Problem Solving", note: "Always on", level: 80, icon: Lightbulb },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative border-t-2 border-ink bg-paper-2">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6"
        >
          <div className="flex items-start gap-4">
            <span className="mt-2 font-mono text-xs tracking-[0.2em] text-muted">04 /</span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
              My
              <span className="text-outline ml-3">toolkit.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Skills I'm sharpening right now
          </p>
        </motion.div>

        <div className="mt-12 border-2 border-ink bg-paper">
          {skills.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="hover"
                className="group grid grid-cols-[auto_auto_1fr] items-center gap-4 border-b-2 border-ink px-4 py-4 transition-colors last:border-b-0 hover:bg-lime sm:grid-cols-[auto_auto_1fr_auto] sm:px-6 sm:py-5"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-muted group-hover:text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="flex h-10 w-10 items-center justify-center border-2 border-ink bg-paper transition-colors group-hover:bg-ink group-hover:text-lime">
                  <Icon size={18} />
                </span>

                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold leading-none sm:text-3xl">
                      {s.name}
                    </h3>
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted group-hover:text-ink sm:block">
                      {s.note}
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden border border-ink bg-paper-2">
                    <motion.div
                      className="h-full bg-ink"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${s.level}%` } : { width: 0 }}
                      transition={{
                        duration: 1.1,
                        delay: 0.25 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>

                <span className="hidden font-display text-2xl font-semibold sm:block">
                  {s.level}
                  <span className="text-sm">%</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}