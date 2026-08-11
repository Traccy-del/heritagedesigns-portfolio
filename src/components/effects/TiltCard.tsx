"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePointerFine } from "@/lib/hooks/usePointerFine";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
}

export function TiltCard({
  children,
  className,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const hasFinePointer = usePointerFine();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransform({
      rotateX,
      rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
    setIsHovered(false);
  };

  return (
    <div className="perspective-[1000px]" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        className={cn("relative preserve-3d transition-shadow duration-300", className)}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: transform.rotateX,
          rotateY: transform.rotateY,
          scale: isHovered && hasFinePointer ? scale : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        {glare && isHovered && hasFinePointer && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
            style={{ transform: "translateZ(1px)" }}
          >
            <div
              className="absolute inset-0 opacity-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${transform.glareX}% ${transform.glareY}%, rgba(255,250,240,0.25) 0%, transparent 60%)`,
              }}
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
