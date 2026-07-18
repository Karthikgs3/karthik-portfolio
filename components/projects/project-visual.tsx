/**
 * Abstract, decorative visual panel used in place of a screenshot until
 * real product screenshots exist. Deliberately not styled to look like a
 * browser mockup or screenshot — it's an abstract data/line motif so it
 * never misrepresents itself as product UI.
 */
export function ProjectVisual({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-border bg-surface ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="projLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--signal-start)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--signal-end)" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="projFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--signal-end)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--signal-end)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* faint grid, evokes a dashboard without depicting one */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            x2="400"
            y1={i * 40}
            y2={i * 40}
            stroke="var(--border)"
            strokeWidth="1"
          />
        ))}

        <path
          d="M0,170 C40,150 60,190 100,160 C140,130 160,175 200,140 C240,105 260,150 300,110 C330,85 360,95 400,60"
          fill="none"
          stroke="url(#projLine)"
          strokeWidth="2"
        />
        <path
          d="M0,170 C40,150 60,190 100,160 C140,130 160,175 200,140 C240,105 260,150 300,110 C330,85 360,95 400,60 L400,240 L0,240 Z"
          fill="url(#projFill)"
        />
      </svg>
    </div>
  );
}
