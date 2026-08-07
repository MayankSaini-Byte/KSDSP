import { cn } from "@/lib/cn";

/**
 * Decorative background layer: soft colour washes plus a few hand-drawn
 * cricket doodles bobbing at different phases. Pure CSS animation (no JS,
 * no hydration cost) — the keyframes are neutralised by the global
 * prefers-reduced-motion block, leaving a still, still-cheerful arrangement.
 */

function SeamBall({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--color-ball)" opacity="0.9" />
      <path
        d="M9 6 C15 13, 15 27, 9 34"
        fill="none"
        stroke="#fdf6ec"
        strokeWidth="1.8"
        strokeDasharray="2.6 3"
        strokeLinecap="round"
      />
      <path
        d="M31 6 C25 13, 25 27, 31 34"
        fill="none"
        stroke="#fdf6ec"
        strokeWidth="1.8"
        strokeDasharray="2.6 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Stumps({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 34 44" className={className} style={style} aria-hidden="true">
      <g stroke="var(--color-pitch)" strokeWidth="3" strokeLinecap="round">
        <path d="M8 12 v28" />
        <path d="M17 12 v28" />
        <path d="M26 12 v28" />
      </g>
      <g fill="var(--color-energy)">
        <rect x="6" y="7" width="11" height="3.5" rx="1.75" />
        <rect x="18" y="7" width="11" height="3.5" rx="1.75" />
      </g>
    </svg>
  );
}

function Bat({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 30 60" className={className} style={style} aria-hidden="true">
      {/* Handle + grip */}
      <rect x="12.6" y="2" width="4.8" height="21" rx="2.4" fill="var(--color-ink)" opacity="0.8" />
      <g stroke="var(--color-paper)" strokeWidth="0.9" opacity="0.5">
        <path d="M12.6 8 h4.8 M12.6 12 h4.8 M12.6 16 h4.8" />
      </g>
      {/* Blade: square shoulders, rounded toe */}
      <path
        d="M8.5 26 Q8.5 21.5 15 21.5 Q21.5 21.5 21.5 26 L21.5 52 Q21.5 57.5 15 57.5 Q8.5 57.5 8.5 52 Z"
        fill="var(--color-cream)"
        stroke="var(--color-ink)"
        strokeWidth="1.8"
      />
      <path d="M15 27 v25" stroke="var(--color-ink)" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

/** The umpire's six: both arms up. Reads as a little celebratory glyph. */
function SixSignal({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 44 44" className={className} style={style} aria-hidden="true">
      <circle cx="22" cy="9" r="5" fill="var(--color-data)" />
      <path
        d="M22 15 v14 M22 19 L9 6 M22 19 L35 6 M22 29 L14 42 M22 29 L30 42"
        fill="none"
        stroke="var(--color-data)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CricketDoodles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {/* Colour washes — the cheer comes mostly from these. */}
      <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-sky blur-3xl opacity-70" />
      <div className="absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full bg-blush blur-3xl opacity-70" />
      <div className="absolute -bottom-32 left-1/4 h-[320px] w-[320px] rounded-full bg-energy/20 blur-3xl" />

      {/* Doodles, each on its own bob phase so they never move in lockstep. */}
      <SeamBall
        className="float-bob spin-slow absolute top-[18%] right-[8%] h-9 w-9 opacity-80"
        style={{ animationDelay: "-1.2s" }}
      />
      <Stumps
        className="float-bob absolute bottom-[14%] left-[6%] h-12 w-12 opacity-60"
        style={{ ["--bob-rot" as string]: "-6deg", animationDelay: "-3s" }}
      />
      <Bat
        className="float-bob absolute top-[8%] right-[38%] hidden h-20 w-20 opacity-40 lg:block"
        style={{ ["--bob-rot" as string]: "22deg", animationDelay: "-4.4s" }}
      />
      <SixSignal
        className="float-bob absolute right-[4%] bottom-[12%] hidden h-10 w-10 opacity-45 md:block"
        style={{ animationDelay: "-2.1s" }}
      />
      <SeamBall
        className="float-bob absolute top-[46%] right-[46%] hidden h-5 w-5 opacity-45 lg:block"
        style={{ animationDelay: "-5.3s" }}
      />
    </div>
  );
}
