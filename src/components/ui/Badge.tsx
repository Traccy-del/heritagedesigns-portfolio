import { cn, formatCategory } from "@/lib/utils";

interface BadgeProps {
  category: string;
  className?: string;
  variant?: "default" | "neo";
}

export function Badge({ category, className, variant = "neo" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider",
        variant === "neo" && "neo-badge text-accent-light",
        variant === "default" && "glass text-muted",
        className
      )}
    >
      {formatCategory(category)}
    </span>
  );
}
