import { useEffect, useState } from "react";
import { STUDENT } from "../../data/portfolio";
import { Icons } from "../ui/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="text-sm text-slate-500">
            © {year}{" "}
            <span className="font-medium text-slate-300">{STUDENT.name}</span>. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-slate-600">Designed & built with care in Bangalore</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={STUDENT.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition hover:text-violet-400"
            aria-label="LinkedIn"
          >
            {Icons.linkedin}
          </a>
          <a
            href={STUDENT.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 transition hover:text-violet-400"
            aria-label="GitHub"
          >
            {Icons.github}
          </a>
          <p className="hidden font-mono text-xs text-slate-600 sm:block">
            React · Tailwind · TypeScript
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0a0a12]/90 text-slate-300 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-violet-500/50 hover:text-violet-300 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        aria-label="Back to top"
      >
        {Icons.arrowUp}
      </button>
    </footer>
  );
}
