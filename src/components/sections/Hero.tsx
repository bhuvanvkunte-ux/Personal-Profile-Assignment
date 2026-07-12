import { PROFILE_PICTURE_URL, STATS, STUDENT } from "../../data/portfolio";
import { useTyping } from "../../hooks/useTyping";
import { GridPattern } from "../effects/Background";
import { Button } from "../ui/Button";
import { Glass } from "../ui/Glass";
import { Icons } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";

const PROFILE_FALLBACK =
  "https://ui-avatars.com/api/?name=Bhuvan+VKunte&size=512&background=6366f1&color=fff&bold=true";

export function Hero() {
  const typed = useTyping(STUDENT.typingRoles);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <GridPattern />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute -right-32 top-40 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <Reveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-xs font-medium text-violet-200 sm:text-sm">{STUDENT.availability}</span>
          </div>

          <p className="mb-3 font-mono text-sm text-violet-400">// {STUDENT.primaryDomain}</p>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="block bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Hi, I&apos;m
            </span>
            <span className="mt-1 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {STUDENT.name}
            </span>
          </h1>

          <p className="mb-2 text-xl font-semibold text-slate-300 sm:text-2xl">{STUDENT.title}</p>

          <p className="mb-6 font-mono text-base text-violet-300 sm:text-lg">
            <span className="text-slate-500">{">"}</span> {typed}
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-violet-400 align-middle" />
          </p>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {STUDENT.tagline}
          </p>

          <div className="mb-10 flex flex-wrap gap-4">
            <Button href="#projects" variant="primary" className="group">
              View Projects
              <span className="transition-transform group-hover:translate-x-1">{Icons.arrow}</span>
            </Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
          </div>

          <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat) => (
              <Glass key={stat.label} className="px-3 py-3 text-center sm:px-4 sm:py-4">
                <p className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">{stat.label}</p>
              </Glass>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={STUDENT.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-violet-500/50 hover:text-violet-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]"
              aria-label="LinkedIn profile"
            >
              {Icons.linkedin}
            </a>
            <a
              href={STUDENT.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-violet-500/50 hover:text-violet-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]"
              aria-label="GitHub profile"
            >
              {Icons.github}
            </a>
            <a
              href={`mailto:${STUDENT.email}`}
              className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-violet-500/50 hover:text-violet-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]"
              aria-label="Send email"
            >
              {Icons.mail}
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="relative flex items-center justify-center">
              {/* Glowing background blur */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-500 opacity-40 blur-3xl motion-safe:animate-pulse-glow" />
              
              {/* Outer rotating ring */}
              <div className="absolute h-[272px] w-[272px] rounded-full bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 opacity-75 blur-[1px] animate-spin-slow sm:h-[304px] sm:w-[304px] lg:h-[336px] lg:w-[336px]" />
              {/* Inner opposite rotating ring */}
              <div className="absolute h-[264px] w-[264px] rounded-full bg-gradient-to-bl from-cyan-400 via-fuchsia-500 to-violet-600 opacity-55 blur-[2px] animate-spin-slow [animation-direction:reverse] [animation-duration:8s] sm:h-[296px] sm:w-[296px] lg:h-[328px] lg:w-[328px]" />

              {/* Profile Image Wrapper */}
              <div className="relative rounded-full border border-white/20 bg-[#050508] p-1.5 shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10">
                <img
                  src={PROFILE_PICTURE_URL}
                  alt={`Portrait of ${STUDENT.name}`}
                  className="h-64 w-64 rounded-full object-cover sm:h-72 sm:w-72 lg:h-80 lg:w-80"
                  width={320}
                  height={320}
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PROFILE_FALLBACK;
                  }}
                />
              </div>

              {/* Floating tech badges */}
              <div className="absolute -top-4 -left-6 z-20 animate-float-slow">
                <div className="rounded-xl border border-white/10 bg-[#07070d]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md flex items-center gap-1.5">
                  <span className="text-violet-400 text-sm font-sans">⚛</span>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">React</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-2 z-20 animate-float-slow [animation-delay:2000ms]">
                <div className="rounded-xl border border-white/10 bg-[#07070d]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md flex items-center gap-1.5">
                  <span className="text-amber-500 text-sm">☕</span>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Java</span>
                </div>
              </div>
              <div className="absolute top-10 -right-8 z-20 animate-float-slow [animation-delay:4000ms]">
                <div className="rounded-xl border border-white/10 bg-[#07070d]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md flex items-center gap-1.5">
                  <span className="text-cyan-400 text-sm">⚙</span>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Spring</span>
                </div>
              </div>
              <div className="absolute bottom-16 -left-10 z-20 animate-float-slow [animation-delay:1500ms]">
                <div className="rounded-xl border border-white/10 bg-[#07070d]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md flex items-center gap-1.5">
                  <span className="text-emerald-400 text-sm">🗄</span>
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">MySQL</span>
                </div>
              </div>
              
              {/* Based in Badge */}
              <Glass className="absolute -bottom-10 left-4 px-4 py-2 sm:-left-4 z-20 border border-white/10 shadow-lg shadow-black/40">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Based in</p>
                <p className="font-semibold text-white text-xs">{STUDENT.location}</p>
              </Glass>

              {/* Status Badge */}
              <Glass className="absolute -right-6 top-28 px-4 py-2 z-20 border border-white/10 shadow-lg shadow-black/40">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Status</p>
                <p className="flex items-center gap-1.5 font-semibold text-emerald-400 text-xs">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Available
                </p>
              </Glass>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-violet-400 motion-safe:animate-bounce sm:block"
        aria-label="Scroll to about section"
      >
        {Icons.chevronDown}
      </a>
    </section>
  );
}
