import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    index: "01",
    title: "Habit Tracker",
    subtitle: "Grow a plant as you complete tasks",
    description:
      "A personal project focused on tracking habits and daily routines. Each completed task waters and grows a virtual plant — reach full bloom when all goals are done. A playful, motivating take on habit building.",
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    visual: "plant",
    link: "#",
    repo: "#",
  },
  {
    index: "02",
    title: "Personal Webpage",
    subtitle: "Learning web technologies",
    description:
      "A personal web project built while learning web technologies — exploring HTML, CSS, and JavaScript to create a clean, responsive page while strengthening core front-end skills.",
    tags: ["HTML", "CSS", "JavaScript"],
    visual: "browser",
    link: "#",
    repo: "#",
  },
  {
    index: "03",
    title: "BookMind",
    subtitle: "A smarter way to read",
    description:
      "A personal project exploring books through an AI lens — BookMind is a reading companion built to help you discover, organize, and get more out of the books you read.",
    tags: ["AI", "Web App", "Books"],
    visual: "book",
    link: "#",
    repo: "#",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function PlantPrint({ grown }) {
  const leaves = [
    { cx: 82, cy: 134, rx: 20, ry: 9, rot: -32 },
    { cx: 120, cy: 116, rx: 20, ry: 9, rot: 32 },
    { cx: 84, cy: 98, rx: 17, ry: 8, rot: -28 },
    { cx: 118, cy: 84, rx: 17, ry: 8, rot: 28 },
  ];
  return (
    <svg viewBox="0 0 200 230" className="h-full w-full" aria-hidden>
      <ellipse cx="100" cy="214" rx="54" ry="6" fill="#16130f" opacity="0.12" />

      {/* pot */}
      <path
        d="M70 168 L130 168 L122 206 Q100 212 78 206 Z"
        fill="#ece6d8"
        stroke="#16130f"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="64" y="158" width="72" height="12" fill="#c9f24a" stroke="#16130f" strokeWidth="3" />

      {/* stem */}
      <motion.line
        x1="100"
        y1="158"
        x2="100"
        y2="56"
        stroke="#16130f"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: grown ? 1 : 0 }}
        style={{ transformOrigin: "100px 158px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* leaves */}
      {leaves.map((l, i) => (
        <motion.g
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: grown ? 1 : 0 }}
          style={{ transformOrigin: `${l.cx}px ${l.cy}px` }}
          transition={{
            duration: 0.5,
            delay: 0.35 + i * 0.12,
            type: "spring",
            stiffness: 170,
            damping: 14,
          }}
        >
          <ellipse
            cx={l.cx}
            cy={l.cy}
            rx={l.rx}
            ry={l.ry}
            transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
            fill="#c9f24a"
            stroke="#16130f"
            strokeWidth="2.5"
          />
          <line
            x1={l.cx}
            y1={l.cy}
            x2={l.cx + (l.rot < 0 ? -l.rx * 0.72 : l.rx * 0.72)}
            y2={l.cy}
            stroke="#16130f"
            strokeWidth="1.5"
            opacity="0.5"
          />
        </motion.g>
      ))}

      {/* flower */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: grown ? 1 : 0 }}
        style={{ transformOrigin: "100px 50px" }}
        transition={{ delay: 0.95, type: "spring", stiffness: 200, damping: 12 }}
      >
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={100 + Math.cos(a) * 13}
              cy={50 + Math.sin(a) * 13}
              r="7.5"
              fill="#ff4d1c"
              stroke="#16130f"
              strokeWidth="2"
            />
          );
        })}
        <circle cx="100" cy="50" r="8" fill="#c9f24a" stroke="#16130f" strokeWidth="2.5" />
      </motion.g>
    </svg>
  );
}

function BrowserMock() {
  return (
    <div className="w-[82%] max-w-sm border-2 border-ink bg-paper shadow-brutal">
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-paper-3 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-vermilion" />
        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-lime" />
        <span className="h-2.5 w-2.5 rounded-full border border-ink bg-paper" />
        <span className="ml-2 h-3 flex-1 border border-ink bg-paper" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="h-3 w-2/3 border border-ink bg-ink" />
        <div className="h-2 w-full border border-ink bg-paper-3" />
        <div className="h-2 w-5/6 border border-ink bg-paper-3" />
        <div className="flex gap-2 pt-1">
          <div className="h-8 w-16 border-2 border-ink bg-lime" />
          <div className="h-8 w-16 border-2 border-ink bg-paper" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-10 border-2 border-ink bg-paper-3" />
          <div className="h-10 border-2 border-ink bg-paper-3" />
          <div className="h-10 border-2 border-ink bg-paper-3" />
        </div>
      </div>
    </div>
  );
}

function BookVisual() {
  return (
    <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden>
      {/* idea spark — the "mind" */}
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 34px" }}
      >
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="120"
            y1="6"
            x2="120"
            y2="17"
            stroke="#ff4d1c"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${deg} 120 34)`}
          />
        ))}
        <circle cx="120" cy="34" r="11" fill="#c9f24a" stroke="#16130f" strokeWidth="3" />
      </motion.g>

      {/* ink cover */}
      <path d="M120 78 C98 68 64 66 34 74 L34 172 C64 164 98 166 120 176 Z" fill="#16130f" />
      <path d="M120 78 C142 68 176 66 206 74 L206 172 C176 164 142 166 120 176 Z" fill="#16130f" />

      {/* pages */}
      <path
        d="M120 72 C100 64 70 62 44 68 L44 162 C70 156 100 158 120 166 Z"
        fill="#ece6d8"
        stroke="#16130f"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M120 72 C140 64 170 62 196 68 L196 162 C170 156 140 158 120 166 Z"
        fill="#ece6d8"
        stroke="#16130f"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* spine */}
      <line x1="120" y1="72" x2="120" y2="166" stroke="#16130f" strokeWidth="3" />

      {/* text lines — left page */}
      {[88, 100, 112, 124, 136].map((y, i) => (
        <line
          key={`l-${y}`}
          x1="58"
          y1={y}
          x2={i === 4 ? 90 : 106}
          y2={y}
          stroke="#16130f"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      ))}

      {/* text lines — right page */}
      {[88, 100, 112, 136].map((y, i) => (
        <line
          key={`r-${y}`}
          x1="134"
          y1={y}
          x2={i === 3 ? 164 : 184}
          y2={y}
          stroke="#16130f"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      ))}

      {/* lime highlight line */}
      <rect x="134" y="121" width="46" height="8" fill="#c9f24a" stroke="#16130f" strokeWidth="1.5" />
    </svg>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="relative border-t-2 border-ink bg-paper">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6"
        >
          <div className="flex items-start gap-4">
            <span className="mt-2 font-mono text-xs tracking-[0.2em] text-muted">03 /</span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
              Things I've
              <span className="text-outline ml-3">built.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Selected personal work
          </p>
        </motion.div>

        <div className="mt-12 space-y-10">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              data-cursor="hover"
              className="group grid border-2 border-ink bg-paper shadow-brutal transition-shadow duration-300 hover:shadow-brutal-lg md:grid-cols-2"
            >
              {/* Visual */}
              <div
                className={`relative flex min-h-[300px] items-center justify-center overflow-hidden border-b-2 border-ink md:border-b-0 md:border-r-2 ${
                  p.visual === "plant" ? "bg-paper-2" : "bg-paper-2"
                }`}
              >
                <div className="absolute right-0 top-0 h-24 w-24 halftone opacity-30" />
                <div className="absolute left-0 bottom-0 h-24 w-24 halftone opacity-20" />
                <div className="relative flex h-64 w-full items-center justify-center px-6">
                  <motion.div
                    animate={hovered === i ? { scale: 1.05, rotate: 1 } : { scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {p.visual === "plant" ? (
                      <div className="h-56 w-48">
                        <PlantPrint grown={inView} />
                      </div>
                    ) : p.visual === "book" ? (
                      <div className="h-56 w-64">
                        <BookVisual />
                      </div>
                    ) : (
                      <BrowserMock />
                    )}
                  </motion.div>
                </div>
                <span className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Fig. {p.index}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-muted">
                    Project {p.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Personal
                  </span>
                </div>

                <h3 className="mt-3 font-display text-4xl font-semibold leading-none tracking-[-0.01em] sm:text-5xl">
                  {p.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion">
                  {p.subtitle}
                </p>
                <p className="mt-4 leading-relaxed text-ink-soft">{p.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="border-2 border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hover:bg-lime"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-6">
                  <a
                    href={p.link}
                    data-cursor="hover"
                    className="group/link link-underline inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    Live Demo
                    <span className="text-vermilion transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                  <a
                    href={p.repo}
                    data-cursor="hover"
                    className="group/link link-underline inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    Source
                    <span className="text-vermilion transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          More coming soon — building in public.
        </p>
      </div>
    </section>
  );
}