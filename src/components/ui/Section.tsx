"use client";

import { cn } from "@/lib/utils";
import { MotionReveal } from "./MotionReveal";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "surface" | "dark" | "glass";
}

const variants = {
  default: "",
  surface: "glass-strong rounded-none",
  dark: "relative overflow-hidden",
  glass: "glass rounded-3xl mx-4 lg:mx-8",
};

export function Section({ children, className, id, variant = "default" }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 lg:py-28 relative", variants[variant], className)}>
      {variant === "dark" && (
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(45,212,191,0.05) 50%, rgba(251,113,133,0.05) 100%)",
          }}
        />
      )}
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  return (
    <MotionReveal className={cn("mb-12 lg:mb-16", align === "center" && "text-center mx-auto max-w-2xl")}>
      {label && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent neo-badge inline-block px-3 py-1">
          {label}
        </p>
      )}
      <h2
        className={cn(
          "text-4xl lg:text-5xl xl:text-6xl leading-[1.1]",
          dark ? "text-foreground" : "text-foreground"
        )}
      >
        {title}
      </h2>
      <div className={cn("shimmer-line mt-4 max-w-xs", align === "center" && "mx-auto")} />
      {description && (
        <p
          className={cn(
            "mt-6 text-lg leading-relaxed max-w-xl",
            align === "center" && "mx-auto",
            "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </MotionReveal>
  );
}
