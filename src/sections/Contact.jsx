import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <section id="contact" className="relative border-t-2 border-ink bg-paper">
      <div ref={ref} className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
        <motion.div
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-6"
        >
          <div className="flex items-start gap-4">
            <span className="mt-2 font-mono text-xs tracking-[0.2em] text-muted">05 /</span>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.02em]">
              Let's
              <span className="text-outline ml-3">talk.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            Open to internships, collabs &amp; good ideas
          </p>
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          >
            <motion.p variants={fadeUp} className="max-w-md font-display text-2xl leading-snug sm:text-3xl">
              Got an idea, a project, or just want to say hi? My inbox is always open.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Email
              </p>
              <a
                href="mailto:sakshamrauniyar.work@gmail.com"
                data-cursor="hover"
                className="link-underline break-all font-display text-2xl font-medium sm:text-3xl"
              >
                sakshamrauniyar.work@gmail.com
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Social
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.1em]"
                >
                  LinkedIn
                  <span className="text-vermilion transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
                <a
                  href="mailto:sakshamrauniyar.work@gmail.com"
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.1em]"
                >
                  Email
                  <span className="text-vermilion transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 inline-flex items-center gap-3 border-2 border-ink bg-paper-2 px-4 py-3"
            >
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-lime-dark" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                Based in Kathmandu · Available for work
              </span>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -right-3 -top-4 rotate-3 border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-brutal">
              Say hello ✦
            </div>

            <div className="border-2 border-ink bg-paper-2 p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 font-display text-lg placeholder:text-muted/60 focus:border-vermilion focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    Your email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 font-display text-lg placeholder:text-muted/60 focus:border-vermilion focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your idea…"
                    className="w-full resize-none border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 font-display text-lg placeholder:text-muted/60 focus:border-vermilion focus:outline-none"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                data-cursor="hover"
                whileTap={{ scale: 0.98 }}
                className="group mt-8 flex w-full items-center justify-center gap-3 border-2 border-ink bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-lime shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-lime hover:text-ink hover:shadow-brutal-lg"
              >
                {sent ? (
                  "Message sent — thank you!"
                ) : (
                  <>
                    Send message
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}