const STAGES = ["Student", "Learner", "Teaching Assistant", "Mentor"] as const;

export function LearningArc() {
  return (
    <ol className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-0">
      {STAGES.map((stage, i) => (
        <li key={stage} className="flex items-center gap-4 sm:flex-1">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-data font-mono text-xs font-bold text-paper">
              {i + 1}
            </span>
            <span className="font-mono text-sm tracking-widest text-ink uppercase">{stage}</span>
          </div>
          {i < STAGES.length - 1 && (
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-data/60 to-data/10 sm:block"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
