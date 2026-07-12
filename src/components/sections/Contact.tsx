import { useState, type FormEvent } from "react";
import { STUDENT } from "../../data/portfolio";
import { Glass } from "../ui/Glass";
import { Icons } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const mailSubject = encodeURIComponent(subject);
    window.location.href = `mailto:${STUDENT.email}?subject=${mailSubject}&body=${body}`;

    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Reach Out"
            title="Contact Me"
            description="Have a question or want to work together? Drop me a message."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal delay={100} className="lg:col-span-2">
            <Glass className="h-full p-8">
              <h3 className="mb-2 text-lg font-semibold text-white">Let&apos;s connect</h3>
              <p className="mb-8 text-sm text-slate-500">
                I typically respond within 24–48 hours. Feel free to reach out via email or socials.
              </p>
              <ul className="space-y-5">
                <li>
                  <a
                    href={`mailto:${STUDENT.email}`}
                    className="group flex items-center gap-3 text-slate-400 transition hover:text-violet-300"
                  >
                    <span className="rounded-lg border border-white/10 p-2.5 transition group-hover:border-violet-500/50 group-hover:shadow-[0_0_16px_rgba(139,92,246,0.25)]">
                      {Icons.mail}
                    </span>
                    <span className="break-all">{STUDENT.email}</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <span className="rounded-lg border border-white/10 p-2.5">{Icons.location}</span>
                  {STUDENT.location}
                </li>
              </ul>
              <div className="mt-8 flex gap-3">
                <a
                  href={STUDENT.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-violet-500/50 hover:text-violet-300"
                  aria-label="LinkedIn"
                >
                  {Icons.linkedin}
                </a>
                <a
                  href={STUDENT.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-slate-400 transition hover:border-violet-500/50 hover:text-violet-300"
                  aria-label="GitHub"
                >
                  {Icons.github}
                </a>
              </div>
            </Glass>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-3">
            <Glass className="p-8">
              {submitted ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-2xl text-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.35)]">
                    ✓
                  </div>
                  <p className="text-lg font-semibold text-white">Opening your email client…</p>
                  <p className="mt-2 max-w-sm text-slate-400">
                    Your message is ready to send. If nothing opens, email me directly at{" "}
                    <a href={`mailto:${STUDENT.email}`} className="text-violet-400 hover:underline">
                      {STUDENT.email}
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-400">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        className="w-full rounded-xl border border-white/10 bg-[#050508]/60 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 focus:shadow-[0_0_24px_rgba(139,92,246,0.2)] focus:bg-[#07070d]/80"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-400">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="w-full rounded-xl border border-white/10 bg-[#050508]/60 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 focus:shadow-[0_0_24px_rgba(139,92,246,0.2)] focus:bg-[#07070d]/80"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-slate-400">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#050508]/60 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 focus:shadow-[0_0_24px_rgba(139,92,246,0.2)] focus:bg-[#07070d]/80"
                      placeholder="Project inquiry"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#050508]/60 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10 focus:shadow-[0_0_24px_rgba(139,92,246,0.2)] focus:bg-[#07070d]/80"
                      placeholder="Tell me about your project or opportunity..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3.5 font-bold text-white shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] active:scale-[0.98] sm:w-auto sm:px-12"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
