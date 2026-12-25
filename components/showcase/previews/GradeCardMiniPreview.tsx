import { Award } from 'lucide-react';

const SUBJECTS = [
  { name: 'Math', score: 118, max: 125 },
  { name: 'Physics', score: 71, max: 75 },
  { name: 'Khmer', score: 66, max: 75 },
];

export function GradeCardMiniPreview() {
  return (
    <div className="w-full max-w-[265px] rounded-xl bg-paper p-3.5 text-ink">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">BAC II Science</p>
          <p className="font-sans text-lg font-extrabold tabular-nums text-ink">
            468 <span className="text-xs font-normal text-ink-soft">/ 500</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          Grade A
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        {SUBJECTS.map((subject) => (
          <div key={subject.name} className="space-y-0.5">
            <div className="flex justify-between font-mono text-[10px] text-ink-soft">
              <span>{subject.name}</span>
              <span>
                {subject.score}/{subject.max}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-card">
              <div
                className="h-full rounded-full bg-ink/80"
                style={{ width: `${Math.round((subject.score / subject.max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
