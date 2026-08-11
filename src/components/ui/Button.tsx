"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/effects/Magnetic";

interface ButtonProps {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  magnetic?: boolean;
}

const variants = {
  primary: "bg-accent text-background neo-btn hover:bg-accent-light",
  secondary: "bg-foreground text-background neo-btn hover:bg-foreground/90",
  outline: "glass text-foreground border-2 border-foreground/30 hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:text-accent underline-offset-4 hover:underline",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-sm",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  type = "button",
  onClick,
  disabled,
  magnetic = true,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-bold tracking-widest uppercase",
    variants[variant],
    sizes[size],
    disabled && "opacity-50 cursor-not-allowed pointer-events-none",
    className
  );

  const useMagnetic = magnetic && variant !== "ghost" && !disabled;

  const inner = href ? (
    <Link href={href} className={classes} data-cursor={useMagnetic ? "magnetic" : "link"}>
      {children}
    </Link>
  ) : (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      data-cursor={useMagnetic ? "magnetic" : "link"}
      whileTap={variant !== "ghost" ? { scale: 0.96 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );

  if (useMagnetic) {
    return <Magnetic strength={0.25}>{inner}</Magnetic>;
  }

  return inner;
}
