import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Inbox } from 'lucide-react';
import Navbar, { PRESETS } from './components/Navbar';
import LeftPanel from './components/LeftPanel';
import Tracker, { TRACKER_STEPS } from './components/Tracker';
import OutputCards from './components/OutputCards';
import { runLocalAgent } from './lib/agent';
import type { AgentResult, BusinessRules, ReplyLanguage } from './lib/types';

const STEP_MS = 875; // 4 steps ≈ 3.5s total tracker animation

export default function App() {
  const [message, setMessage] = useState('');
  const [language, setLanguage] = useState<ReplyLanguage>('english');
  const [rules, setRules] = useState<BusinessRules>({
    basePrice: 3500,
    deliveryDaysMin: 10,
    deliveryDaysMax: 14,
    courier: 'TCS',
  });

  const [isRunning, setIsRunning] = useState(false);
  const [showTracker, setShowTracker] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<AgentResult | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const runAgent = useCallback(() => {
    if (!message.trim()) return;

    timersRef.current.forEach(clearTimeout);
    setIsRunning(true);
    setShowTracker(true);
    setCurrentStep(0);
    setResult(null);

    // Walk through the 4 tracker steps (~3.5s), then reveal results.
    TRACKER_STEPS.forEach((_, i) => {
      timersRef.current.push(window.setTimeout(() => setCurrentStep(i), i * STEP_MS));
    });
    timersRef.current.push(
      window.setTimeout(() => {
        const r = runLocalAgent(message, language, rules);
        setResult(r);
        setCurrentStep(TRACKER_STEPS.length);
        setIsRunning(false);
      }, TRACKER_STEPS.length * STEP_MS + 200),
    );
  }, [message, language, rules]);

  const loadPreset = useCallback((key: 'bridal' | 'kurti' | 'shawl') => {
    const preset = PRESETS.find((p) => p.key === key);
    if (!preset) return;
    setMessage(preset.message);
    // Pre-tune business rules to make the demo feel real
    if (key === 'bridal') {
      setRules((r) => ({ ...r, basePrice: 24000, deliveryDaysMin: 14, deliveryDaysMax: 21 }));
      setLanguage('bilingual');
    } else if (key === 'kurti') {
      setRules((r) => ({ ...r, basePrice: 3500, deliveryDaysMin: 7, deliveryDaysMax: 10 }));
      setLanguage('english');
    } else {
      setRules((r) => ({ ...r, basePrice: 6500, deliveryDaysMin: 10, deliveryDaysMax: 14 }));
      setLanguage('roman-urdu');
    }
  }, []);

  return (
    <div className="min-h-screen bg-ink-50">
      <Navbar onLoadPreset={loadPreset} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero strip */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-serif text-2xl font-semibold text-ink-900 sm:text-3xl">
            Turn DMs into done deals.
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-500 sm:text-base">
            Paste a customer inquiry, run the agent, and get a ready-to-send reply, color pairings,
            a price quote, and your next steps — all in seconds.
          </p>
        </div>

        {/* Two-column workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: inquiry & settings */}
          <LeftPanel
            message={message}
            onMessageChange={setMessage}
            language={language}
            onLanguageChange={setLanguage}
            rules={rules}
            onRulesChange={setRules}
            onRun={runAgent}
            isRunning={isRunning}
          />

          {/* Right: agent output */}
          <section className="flex flex-col gap-5">
            {!showTracker && !result && (
              <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-ink-200 bg-white/60 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-900 shadow-card">
                  <Bot className="h-8 w-8 text-emerald-400" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-ink-900">Your AI Agent is ready</p>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-ink-500">
                    Load a sample inquiry or paste a real customer message on the left, then hit
                    "Run AI Agent" to see the full workflow.
                  </p>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-full bg-ink-100 px-4 py-2 text-xs font-semibold text-ink-500">
                  <Inbox className="h-3.5 w-3.5" />
                  No API key needed — runs fully in your browser
                </div>
              </div>
            )}

            {showTracker && <Tracker currentStep={currentStep} done={!isRunning && !!result} />}

            {result && <OutputCards result={result} />}
          </section>
        </div>
      </main>

      <footer className="border-t border-ink-200/70 py-6 text-center text-xs text-ink-400">
        ArtisanFlow AI — Agentic Assistant for Handmade Businesses
      </footer>
    </div>
  );
}
