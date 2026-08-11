"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/effects/Magnetic";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
            scrolled ? "glass-strong shadow-lg shadow-black/20" : "glass"
          )}
        >
          <Link href="/" className="font-display text-2xl tracking-tight text-foreground group">
            <span className="group-hover:gradient-text transition-all duration-300">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) =>
              "children" in item ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setWorkOpen(true)}
                  onMouseLeave={() => setWorkOpen(false)}
                >
                  <button className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted hover:text-accent transition-colors rounded-lg hover:bg-white/5">
                    {item.label} ▾
                  </button>
                  <AnimatePresence>
                    {workOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-2 min-w-[200px]"
                      >
                        <div className="glass-strong rounded-xl py-2 overflow-hidden shadow-xl shadow-black/30">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-muted hover:text-accent hover:bg-white/5 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted hover:text-accent transition-colors rounded-lg hover:bg-white/5"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <Magnetic strength={0.3}>
              <Link
                href="/contact"
                className="inline-flex items-center bg-accent text-background px-5 py-2.5 text-xs font-bold uppercase tracking-widest neo-btn hover:bg-accent-light transition-colors"
                data-cursor="magnetic"
              >
                Start a Project
              </Link>
            </Magnetic>
          </div>

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={cn("block h-0.5 w-6 bg-foreground transition-all duration-300", mobileOpen && "rotate-45 translate-y-2")} />
            <span className={cn("block h-0.5 w-6 bg-foreground transition-all duration-300", mobileOpen && "opacity-0")} />
            <span className={cn("block h-0.5 w-6 bg-foreground transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-2")} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mx-4 mt-2 glass-strong rounded-2xl overflow-hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {siteConfig.nav.map((item) =>
                "children" in item ? (
                  <div key={item.label}>
                    <p className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-2">{item.label}</p>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2.5 px-3 text-muted hover:text-accent rounded-lg hover:bg-white/5 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 px-3 text-sm font-bold uppercase tracking-widest text-muted hover:text-accent rounded-lg hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center bg-accent text-background px-5 py-3 text-xs font-bold uppercase tracking-widest neo-btn"
              >
                Start a Project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
