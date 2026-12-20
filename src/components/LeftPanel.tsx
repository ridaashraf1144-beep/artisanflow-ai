import { useState } from 'react';
import { ChevronDown, ChevronUp, Play, Languages, Package, Truck, Wallet } from 'lucide-react';
import type { BusinessRules, ReplyLanguage } from '../lib/types';

interface LeftPanelProps {
  message: string;
  onMessageChange: (v: string) => void;
  language: ReplyLanguage;
  onLanguageChange: (l: ReplyLanguage) => void;
  rules: BusinessRules;
  onRulesChange: (r: BusinessRules) => void;
  onRun: () => void;
  isRunning: boolean;
}

const LANGUAGES: { key: ReplyLanguage; label: string }[] = [
  { key: 'english', label: 'English' },
  { key: 'roman-urdu', label: 'Roman Urdu' },
  { key: 'bilingual', label: 'Bilingual' },
];

const inputCls =
  'w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm transition placeholder:text-ink-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25';

export default function LeftPanel({
  message,
  onMessageChange,
  language,
  onLanguageChange,
  rules,
  onRulesChange,
  onRun,
  isRunning,
}: LeftPanelProps) {
  const [rulesOpen, setRulesOpen] = useState(true);

  return (
    <section className="flex flex-col gap-5">
      {/* Customer message */}
      <div className="rounded-2xl border border-ink-200/70 bg-white p-5 shadow-card">
        <label className="mb-2 flex items-center gap-2 text-sm font-bold text-ink-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-maroon-50 text-maroon-600">
            <Languages className="h-4 w-4" />
          </span>
          Customer Message
        </label>
        <p className="mb-3 text-xs text-ink-500">
          Paste the Instagram / WhatsApp DM here — English and Roman Urdu both work.
        </p>
        <textarea
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          rows={7}
          placeholder="e.g. Assalam o Alaikum! Mujhe bridal suit chahiye maroon velvet mein..."
          className={`${inputCls} resize-none leading-relaxed`}
        />
      </div>

      {/* Reply language */}
      <div className="rounded-2xl border border-ink-200/70 bg-white p-5 shadow-card">
        <p className="mb-3 text-sm font-bold text-ink-900">Reply Language</p>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-ink-100 p-1">
          {LANGUAGES.map((l) => (
            <button
              key={l.key}
              onClick={() => onLanguageChange(l.key)}
              className={`rounded-lg px-2 py-2 text-xs font-semibold transition sm:text-sm ${
                language === l.key
                  ? 'bg-ink-900 text-white shadow-sm'
                  : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Business rules */}
      <div className="rounded-2xl border border-ink-200/70 bg-white shadow-card">
        <button
          onClick={() => setRulesOpen((o) => !o)}
          className="flex w-full items-center justify-between px-5 py-4"
        >
          <span className="flex items-center gap-2 text-sm font-bold text-ink-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Package className="h-4 w-4" />
            </span>
            Quick Business Rules
          </span>
          {rulesOpen ? <ChevronUp className="h-4 w-4 text-ink-500" /> : <ChevronDown className="h-4 w-4 text-ink-500" />}
        </button>
        {rulesOpen && (
          <div className="grid grid-cols-2 gap-4 border-t border-ink-100 px-5 py-4 animate-reveal">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-600">
                <Wallet className="h-3.5 w-3.5" /> Base Price (PKR)
              </label>
              <input
                type="number"
                min={500}
                step={500}
                value={rules.basePrice}
                onChange={(e) => onRulesChange({ ...rules, basePrice: Number(e.target.value) || 0 })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-600">
                <Truck className="h-3.5 w-3.5" /> Courier
              </label>
              <select
                value={rules.courier}
                onChange={(e) => onRulesChange({ ...rules, courier: e.target.value as BusinessRules['courier'] })}
                className={inputCls}
              >
                <option value="TCS">TCS</option>
                <option value="Leopards">Leopards</option>
              </select>
            </div>
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600">Delivery Min (days)</label>
                <input
                  type="number"
                  min={1}
                  value={rules.deliveryDaysMin}
                  onChange={(e) => onRulesChange({ ...rules, deliveryDaysMin: Number(e.target.value) || 1 })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ink-600">Delivery Max (days)</label>
                <input
                  type="number"
                  min={1}
                  value={rules.deliveryDaysMax}
                  onChange={(e) => onRulesChange({ ...rules, deliveryDaysMax: Number(e.target.value) || 1 })}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Run button */}
      <button
        onClick={onRun}
        disabled={isRunning || !message.trim()}
        className="group flex items-center justify-center gap-2.5 rounded-2xl bg-ink-900 px-6 py-4 text-sm font-bold text-white shadow-lift transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-40 sm:text-base"
      >
        <Play className="h-5 w-5 fill-emerald-400 text-emerald-400 transition group-hover:scale-110" />
        {isRunning ? 'Agent Working…' : 'Run AI Agent'}
      </button>
    </section>
  );
}
