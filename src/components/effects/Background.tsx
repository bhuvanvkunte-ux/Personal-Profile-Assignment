export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute -left-[20%] top-0 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px] motion-safe:animate-aurora-1" />
      <div className="absolute -right-[15%] top-[20%] h-[450px] w-[450px] rounded-full bg-fuchsia-600/15 blur-[100px] motion-safe:animate-aurora-2" />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[90px] motion-safe:animate-aurora-3" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

export function GridPattern() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      aria-hidden
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)`,
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
      }}
    />
  );
}
