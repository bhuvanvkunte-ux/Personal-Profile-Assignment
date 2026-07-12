import { useState } from "react";
import { PROJECTS } from "../../data/portfolio";
import type { ProjectCategory } from "../../types";
import { Badge } from "../ui/Badge";
import { Icons } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionTitle } from "../ui/SectionTitle";

const CATEGORIES: ProjectCategory[] = ["All", "Web App", "Mobile"];



function ProjectHeaderMockup({ projectId }: { projectId: number }) {
  if (projectId === 1) {
    // E-Commerce Store UI Mockup
    return (
      <div className="absolute inset-0 flex flex-col justify-between p-3 select-none overflow-hidden font-sans">
        {/* Browser Top Bar */}
        <div className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-1.5 backdrop-blur-md border border-white/5 shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-green-400" />
          </div>
          <div className="h-2 w-20 rounded bg-white/20" />
          <div className="h-4 w-4 rounded-full bg-white/25 flex items-center justify-center text-[8px] text-white font-bold">🛒</div>
        </div>

        {/* Product Selection Interface */}
        <div className="flex gap-2.5 mt-2.5">
          <div className="flex-1 rounded bg-white/10 p-2 flex flex-col gap-1 border border-white/5">
            <div className="h-8 rounded bg-gradient-to-br from-indigo-500/40 to-pink-500/40" />
            <div className="h-1.5 w-8 rounded bg-white/30" />
            <div className="h-1 w-5 rounded bg-white/20" />
          </div>
          <div className="flex-1 rounded bg-white/10 p-2 flex flex-col gap-1 border border-white/5">
            <div className="h-8 rounded bg-gradient-to-br from-violet-500/40 to-fuchsia-500/40" />
            <div className="h-1.5 w-10 rounded bg-white/30" />
            <div className="h-1 w-4 rounded bg-white/20" />
          </div>
          <div className="flex-1 rounded bg-[#0a0a16]/60 p-2 flex flex-col gap-1 border border-violet-500/30 shadow-lg backdrop-blur-sm transform -translate-y-1 transition duration-500">
            <div className="h-8 rounded bg-gradient-to-br from-cyan-500/40 to-blue-500/40" />
            <div className="h-1.5 w-9 rounded bg-white/30" />
            <div className="h-2 w-full rounded bg-emerald-500/40 border border-emerald-400/20 text-[6px] font-bold text-center text-emerald-100 py-0.5 shadow-sm">BUY</div>
          </div>
        </div>
      </div>
    );
  }
  
  if (projectId === 2) {
    // Job Portal UI Mockup
    return (
      <div className="absolute inset-0 flex flex-col justify-between p-3 select-none overflow-hidden font-sans">
        {/* Top Header Navigation */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="h-3 w-16 rounded bg-white/25" />
          <div className="flex gap-1.5">
            <span className="h-3.5 w-7 rounded bg-white/10 text-[6px] text-white font-bold flex items-center justify-center border border-white/5">Jobs</span>
            <span className="h-3.5 w-9 rounded bg-amber-500/90 text-[6px] text-white font-extrabold flex items-center justify-center shadow-sm">Post</span>
          </div>
        </div>

        {/* Dashboard Job Listings Card */}
        <div className="flex flex-col gap-2 mt-2">
          {/* Job Card 1 */}
          <div className="flex items-center justify-between rounded bg-white/5 p-1.5 border border-white/5 hover:bg-white/10 transition">
            <div className="flex flex-col gap-0.5">
              <div className="h-2 w-20 rounded bg-white/30" />
              <div className="h-1 w-10 rounded bg-white/15" />
            </div>
            <div className="rounded bg-emerald-500/25 px-1.5 py-0.5 text-[5.5px] font-bold text-emerald-300 border border-emerald-500/20">Applied</div>
          </div>
          {/* Job Card 2 */}
          <div className="flex items-center justify-between rounded bg-[#0a0a16]/60 p-1.5 border border-amber-500/35 shadow-md backdrop-blur-sm transform -translate-y-0.5 transition duration-500">
            <div className="flex flex-col gap-0.5">
              <div className="h-2 w-24 rounded bg-white/40" />
              <div className="h-1 w-14 rounded bg-white/20" />
            </div>
            <div className="rounded bg-amber-500 text-[6px] font-extrabold text-[#050508] px-2 py-0.5 shadow-sm hover:bg-amber-400 transition">Apply</div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 3) {
    // Student Database Terminal Mockup
    return (
      <div className="absolute inset-0 flex flex-col justify-between p-3 select-none overflow-hidden font-mono text-[7px] leading-tight text-cyan-400">
        {/* Terminal Window Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-slate-500 font-sans">
          <span>bash - student_db.sh</span>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-green-500/50" />
          </div>
        </div>

        {/* Console Commands & Output */}
        <div className="flex-1 mt-1.5 flex flex-col gap-1 font-mono text-[7px] leading-normal">
          <div>
            <span className="text-pink-400">bvk@dev:~$</span> <span className="text-white">mysql -u root -p</span>
          </div>
          <div>
            <span className="text-cyan-400">mysql&gt;</span> <span className="text-emerald-400">SELECT id, name, gpa FROM students;</span>
          </div>
          {/* SQL Output Table */}
          <div className="rounded bg-[#050509]/95 p-1 border border-white/10 font-mono text-slate-300 flex flex-col shadow-lg">
            <div className="text-[5.5px] text-slate-500 border-b border-white/5 pb-0.5 mb-0.5">
              +----+-----------------+-----+<br />
              | id | name            | gpa |<br />
              +----+-----------------+-----+
            </div>
            <div className="text-[5.5px] leading-snug">
              | 01 | Rahul Sharma    | 3.8 |<br />
              | 02 | Priya Patel     | 3.9 |
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTitle
            eyebrow="Portfolio"
            title="Featured Projects"
            description="Real-world applications built with modern technologies."
          />
        </Reveal>

        <Reveal delay={80}>
          <div
            className="mb-12 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.4)]"
                    : "border border-white/10 bg-white/5 text-slate-400 hover:border-violet-500/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.01] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2.5 hover:border-violet-500/35 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]">
                {/* Visual Header Mockup */}
                <div className={`relative h-44 bg-gradient-to-br ${project.accent} p-4 border-b border-white/5 overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/35 backdrop-blur-[0.5px] transition duration-500 group-hover:bg-black/25" />
                  
                  {/* Mockup drawing */}
                  <ProjectHeaderMockup projectId={project.id} />
                  
                  {/* Floating Badges */}
                  <div className="absolute top-3 right-3 flex gap-1.5 z-10">
                    <Badge variant="success">{project.status}</Badge>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-white transition duration-300 group-hover:text-violet-300 mb-2.5">
                    {project.title}
                  </h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-violet-500/10 px-2.5 py-1 font-mono text-[10px] text-violet-300 border border-violet-500/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    {project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition hover:text-violet-300"
                      >
                        Live Demo {Icons.external}
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-slate-600 flex items-center">Demo unavailable</span>
                    )}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
                      >
                        GitHub {Icons.external}
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-slate-600 flex items-center">Source private</span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-slate-500">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}
