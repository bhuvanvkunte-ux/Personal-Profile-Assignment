import type { ReactNode } from "react";

interface GlassProps {
  className?: string;
  children: ReactNode;
}

export function Glass({ className = "", children }: GlassProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}
