import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useSpring(cursorX, { stiffness: 900, damping: 45 });
  const dotY = useSpring(cursorY, { stiffness: 900, damping: 45 });
  const ringX = useSpring(cursorX, { stiffness: 200, damping: 22 });
  const ringY = useSpring(cursorY, { stiffness: 200, damping: 22 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const over = (e) => {
      const interactive = e.target.closest(
        "a, button, [data-cursor='hover'], input, textarea, select"
      );
      setHovering(!!interactive);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      {/* inner dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{ scale: hovering ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="h-2 w-2 bg-ink"
        />
      </motion.div>

      {/* trailing ring / label */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: hovering ? 64 : 34,
            height: hovering ? 64 : 34,
            backgroundColor: hovering ? "#c9f24a" : "rgba(201,242,74,0)",
            borderColor: "#16130f",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="flex items-center justify-center rounded-full border-2 border-ink"
        >
          <motion.span
            animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.4 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-lg font-bold leading-none text-ink"
          >
            ↗
          </motion.span>
        </motion.div>
      </motion.div>
    </>
  );
}