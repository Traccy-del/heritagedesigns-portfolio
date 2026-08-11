"use client";

import { MagneticCursor } from "./MagneticCursor";
import { PageTransition } from "./PageTransition";

interface ClientEffectsProps {
  children: React.ReactNode;
}

export function ClientEffects({ children }: ClientEffectsProps) {
  return (
    <>
      <MagneticCursor />
      <PageTransition>{children}</PageTransition>
    </>
  );
}
