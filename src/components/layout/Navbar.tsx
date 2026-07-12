import { useCallback, useEffect, useState } from "react";
import { NAV_LINKS, RESUME_URL, SECTION_IDS } from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { Icons } from "../ui/Icons";
import { Logo } from "../ui/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 py-3 sm:py-4 px-4 sm:px-6`}
    >
      <nav
        className={`mx-auto flex w-full items-center justify-between transition-all duration-500 ${
          scrolled
            ? "max-w-4xl rounded-2xl border border-white/10 bg-[#07070d]/85 px-5 py-2.5 shadow-lg shadow-black/35 backdrop-blur-2xl"
            : "max-w-6xl px-2 py-4 bg-transparent border-b border-transparent"
        }`}
        aria-label="Main navigation"
      >
        <a href="#home" className="group flex shrink-0 items-center gap-2" onClick={close}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.2)] transition-all hover:border-violet-400/60 hover:bg-violet-500/20 hover:shadow-[0_0_32px_rgba(139,92,246,0.4)] sm:flex"
          >
            {Icons.download}
            Resume
          </a>

          <button
            type="button"
            className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:bg-white/5 hover:text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? Icons.close : Icons.menu}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mt-2.5 rounded-2xl border border-white/10 bg-[#07070d]/95 p-5 shadow-xl shadow-black/40 backdrop-blur-2xl lg:hidden max-w-4xl mx-auto">
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={close}
                    className={`block rounded-xl px-4 py-3 text-base transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-violet-600/20 to-fuchsia-600/10 border border-violet-500/20 font-semibold text-violet-200"
                        : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition hover:scale-[1.01]"
          >
            {Icons.download}
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
