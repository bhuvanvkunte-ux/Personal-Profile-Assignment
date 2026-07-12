import { STUDENT } from "../../data/portfolio";
import { Glass } from "../ui/Glass";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="About Me"
            title="Who I Am"
            description="A developer passionate about building products that are both functional and delightful."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal delay={100} className="lg:col-span-2">
            <Glass className="h-full p-8 transition duration-300 hover:border-violet-500/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.12)]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-2xl">
                ✦
              </div>
              <h3 className="mb-4 text-xl font-semibold text-white">Professional Summary</h3>
              <p className="leading-relaxed text-slate-400">{STUDENT.shortAbout}</p>
            </Glass>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-3">
            <Glass className="h-full p-8 transition duration-300 hover:border-fuchsia-500/30 hover:shadow-[0_0_40px_rgba(217,70,239,0.1)]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-2xl">
                ◈
              </div>
              <h3 className="mb-4 text-xl font-semibold text-white">My Journey</h3>
              <p className="whitespace-pre-line leading-relaxed text-slate-400">{STUDENT.detailedAbout}</p>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
