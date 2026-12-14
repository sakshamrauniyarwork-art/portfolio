import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    index: "01",
    school: "DAV",
    location: "Kathmandu, Nepal",
    degree: "Grade 11–12, Science with Mathematics",
    meta: "GPA 3.25 · Completed 2026",
    tag: "Higher Secondary",
  },
  {
    index: "02",
    school: "DAV HS School",
    location: "Kathmandu, Nepal",
    degree: "Secondary Education Examination (SEE)",
    meta: "GPA 3.22",
    tag: "Secondary",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative border-t-2 border-ink bg-paper-2">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6"
        >
          <div className="flex items-start gap-4">
            <span className="mt-2 font-mono text-xs tracking-[0.2em] text-muted">02 /</span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
              Where I
              <span className="text-outline ml-3">studied.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Foundation in science &amp; mathematics
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {education.map((e, i) => (
            <motion.article
              key={e.school}
              initial={{ opacity: 0, y: 34 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
              data-cursor="hover"
              className="group relative border-2 border-ink bg-paper shadow-brutal transition-shadow hover:shadow-brutal-lg"
            >
              {/* lime tab */}
              <div className="absolute -top-3 left-6 border-2 border-ink bg-lime px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
                {e.tag}
              </div>

              <div className="flex items-start justify-between border-b-2 border-ink px-6 pb-5 pt-7">
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-none">
                    {e.school}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {e.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted">{e.index}</span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 px-6 py-5">
                <p className="max-w-xs text-ink-soft">{e.degree}</p>
                <span className="border-2 border-ink bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-lime">
                  {e.meta}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
        >
          <span className="h-2 w-2 bg-vermilion" />
          Actively taking part in school &amp; college events.
        </motion.p>
      </div>
    </section>
  );
}