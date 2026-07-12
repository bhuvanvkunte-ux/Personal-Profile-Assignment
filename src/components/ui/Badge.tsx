import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "outline";
}

const styles = {
  default: "bg-violet-500/15 text-violet-300 border-violet-500/20",
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  outline: "bg-transparent text-slate-400 border-white/10",
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
