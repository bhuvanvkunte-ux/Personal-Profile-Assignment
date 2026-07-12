import { STUDENT } from "../../data/portfolio";
import { Icons } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";

export function CTA() {
  return (
    <section id="cta" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-br from-violet-950/70 via-[#0a0a12] to-fuchsia-950/50 p-10 text-center shadow-[0_0_80px_rgba(139,92,246,0.2)] backdrop-blur-xl sm:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet-500/25 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-fuchsia-500/20 blur-[80px]" />
            <p className="relative mb-3 font-mono text-sm text-violet-400">{STUDENT.availability}</p>
            <h2 className="relative mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {STUDENT.ctaMessage}
            </h2>
            <p className="relative mx-auto mb-10 max-w-lg text-slate-400">
              Have a project in mind or an opening on your team? I&apos;d love to connect and explore how we
              can work together.
            </p>
            <a
              href="#contact"
              className="relative inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold text-[#050508] transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
            >
              Get In Touch
              {Icons.arrow}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
