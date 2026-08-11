"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { usePointerFine } from "@/lib/hooks/usePointerFine";

type CursorVariant = "default" | "magnetic" | "link" | "hidden";

export function MagneticCursor() {
  const hasFinePointer = usePointerFine();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  const springConfig = { damping: 28, stiffness: 280, mass: 0.5 };
  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);
  const ringX = useSpring(cursorX, { damping: 22, stiffness: 180, mass: 0.8 });
  const ringY = useSpring(cursorY, { damping: 22, stiffness: 180, mass: 0.8 });

  useEffect(() => {
    if (!hasFinePointer) return;

    document.body.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setIsVisible(true);
      });
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const magnetic = target.closest("[data-cursor='magnetic']");
      const link = target.closest("a, button, [data-cursor='link']");

      if (magnetic) setVariant("magnetic");
      else if (link) setVariant("link");
      else setVariant("default");
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hasFinePointer, cursorX, cursorY]);

  if (!hasFinePointer) return null;

  const ringSize =
    variant === "magnetic" ? 64 : variant === "link" ? 48 : 36;

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
            style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
          >
            <motion.div
              animate={{
                scale: variant === "magnetic" ? 0.5 : variant === "link" ? 0.8 : 1,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="w-2 h-2 rounded-full bg-white"
            />
          </motion.div>

          <motion.div
            className="pointer-events-none fixed top-0 left-0 z-[9998]"
            style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
          >
            <motion.div
              animate={{
                width: ringSize,
                height: ringSize,
                borderColor:
                  variant === "magnetic"
                    ? "rgba(245, 158, 11, 0.8)"
                    : variant === "link"
                      ? "rgba(45, 212, 191, 0.6)"
                      : "rgba(255, 250, 240, 0.25)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-full border-2"
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
