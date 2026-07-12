import { CERTIFICATIONS } from "../../data/portfolio";
import { Glass } from "../ui/Glass";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Credentials"
            title="Certifications"
            description="Professional training and certifications I've earned."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 100}>
              <Glass className="group flex h-full items-start gap-5 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.18)] sm:p-8">
                {/* SVG Certificate Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/5 text-2xl transition duration-500 group-hover:scale-105 group-hover:border-violet-400/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  <svg className="h-7 w-7 text-violet-400 transition duration-500 group-hover:text-violet-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white transition duration-300 group-hover:text-violet-200">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-violet-300">{cert.issuer}</p>
                  
                  {/* Verified Badge */}
                  <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Verified
                  </span>
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
