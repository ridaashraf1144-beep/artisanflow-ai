import { Check, Loader2, Circle } from 'lucide-react';

export interface TrackerStep {
  label: string;
}

export const TRACKER_STEPS: TrackerStep[] = [
  { label: 'Parsing customer intent, garment type & fabric…' },
  { label: 'Matching complementary color & thread palettes…' },
  { label: 'Calculating custom price estimate & delivery window…' },
  { label: 'Drafting personalized WhatsApp reply & order card…' },
];

interface TrackerProps {
  currentStep: number; // index of the step currently running
  done: boolean;
}

export default function Tracker({ currentStep, done }: TrackerProps) {
  return (
    <div className="animate-reveal rounded-2xl border border-ink-200/70 bg-white p-6 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-serif text-lg font-semibold text-ink-900">Agent Execution</h3>
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
            done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          {done ? 'Completed' : 'Running'}
        </span>
      </div>
      <ol className="space-y-4">
        {TRACKER_STEPS.map((step, i) => {
          const isDone = done || i < currentStep;
          const isRunning = !done && i === currentStep;
          return (
            <li key={step.label} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : isRunning
                      ? 'bg-ink-900 text-white'
                      : 'border border-ink-200 bg-white text-ink-300'
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : isRunning ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Circle className="h-2 w-2" />}
              </span>
              <div className="min-w-0">
                <p className={`text-sm transition-colors ${isDone || isRunning ? 'font-semibold text-ink-900' : 'text-ink-400'}`}>
                  Step {i + 1}: {step.label}
                </p>
                {isRunning && (
                  <div className="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-ink-100">
                    <div className="h-full w-1/3 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent bg-[length:400px_100%]" />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
