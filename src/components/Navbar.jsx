import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-ink transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-md" : "bg-paper/40 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Wordmark */}
        <a href="#hero" data-cursor="hover" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-ink font-display text-sm font-bold text-lime transition-colors group-hover:bg-lime group-hover:text-ink">
            SR
          </span>
          <span className="hidden font-mono text-[11px] uppercase leading-tight tracking-[0.18em] sm:block">
            Sakchyam
            <br />
            Rauniyar
          </span>
        </a>

        {/* Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="hover"
                className="link-underline px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] hover:text-vermilion"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          data-cursor="hover"
          className="group inline-flex items-center gap-2 border-2 border-ink bg-lime px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg sm:text-xs"
        >
          Let's talk
          <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </nav>
    </motion.header>
  );
}