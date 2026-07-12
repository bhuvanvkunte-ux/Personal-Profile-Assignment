import { EDUCATION } from "../../data/portfolio";
import { Glass } from "../ui/Glass";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-fuchsia-600/12 blur-[100px]" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Academics"
            title="Education"
            description="My academic foundation in engineering and sciences."
          />
        </Reveal>

        <div className="relative space-y-0">
          {EDUCATION.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 120}>
              <div className="relative flex gap-6 pb-12 last:pb-0">
                {i < EDUCATION.length - 1 && (
                  <div className="absolute left-[19px] top-12 h-[calc(100%-28px)] w-0.5 bg-gradient-to-b from-violet-500/70 via-fuchsia-500/40 to-transparent" />
                )}
                
                {/* Glowing Node */}
                <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-[#07070d] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  <svg className="h-5 w-5 text-violet-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c0 2 2.5 3 6 3s6-1 6-3v-5"/>
                  </svg>
                </div>
                
                {/* Information Card */}
                <Glass className="flex-1 p-6 transition-all duration-500 hover:border-violet-500/35 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(139,92,246,0.18)]">
                  <span className="mb-3.5 inline-block rounded-full bg-violet-500/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-300 border border-violet-500/15">
                    {edu.status}
                  </span>
                  <h3 className="text-lg font-bold text-white sm:text-xl transition duration-300 hover:text-violet-200">{edu.degree}</h3>
                  <p className="mt-2 font-medium text-violet-300 text-sm sm:text-base">{edu.institute}</p>
                  <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                    <svg className="h-3.5 w-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {edu.location}
                  </p>
                </Glass>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
