interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="mb-14 text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-violet-400 sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="bg-gradient-to-r from-white via-violet-100 to-fuchsia-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">{description}</p>
      )}
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_24px_rgba(139,92,246,0.5)]" />
    </div>
  );
}
