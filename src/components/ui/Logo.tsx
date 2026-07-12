export function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Glowing SVG Monogram Icon */}
      <div className="relative group/logo flex h-10 w-10 items-center justify-center">
        {/* Glow effect behind the logo */}
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 opacity-75 blur-md transition duration-500 group-hover/logo:opacity-100 group-hover/logo:blur-lg" />
        
        {/* SVG Container */}
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#07070c] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
          <svg
            viewBox="0 0 100 100"
            className="h-7 w-7 text-white transition-transform duration-500 group-hover/logo:scale-110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Stylized Hexagon/Shield Outline */}
            <path
              d="M50 12 L85 32 L85 68 L50 88 L15 68 L15 32 Z"
              stroke="url(#logo-grad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Minimalist Terminal Bracket & Dot representing Code */}
            <path
              d="M38 40 L28 50 L38 60"
              stroke="url(#logo-grad-2)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M62 40 L72 50 L62 60"
              stroke="url(#logo-grad-2)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="50" r="5" fill="#22c55e" className="animate-pulse" />
            
            {/* Gradients */}
            <defs>
              <linearGradient id="logo-grad" x1="15" y1="12" x2="85" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a78bfa" /> {/* violet */}
                <stop offset="50%" stopColor="#ec4899" /> {/* fuchsia */}
                <stop offset="100%" stopColor="#22d3ee" /> {/* cyan */}
              </linearGradient>
              <linearGradient id="logo-grad-2" x1="28" y1="40" x2="72" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col select-none">
        <span className="font-sans text-base font-bold tracking-tight text-white sm:text-lg">
          Bhuvan <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">V Kunte</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500">
          Portfolio
        </span>
      </div>
    </div>
  );
}
