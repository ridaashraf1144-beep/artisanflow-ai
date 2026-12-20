import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onLoadPreset: (key: 'bridal' | 'kurti' | 'shawl') => void;
}

const PRESETS: { key: 'bridal' | 'kurti' | 'shawl'; label: string; message: string }[] = [
  {
    key: 'bridal',
    label: 'Bridal Suit',
    message:
      'Assalam o Alaikum! I saw your bridal suits on Instagram. Mujhe apni shaadi ke liye ek bridal suit chahiye maroon velvet mein heavy zardozi handwork ke saath. Price kya hogi aur kitne din lagenge? Thora urgent hai.',
  },
  {
    key: 'kurti',
    label: 'Casual Kurti',
    message:
      'Hi! I love your casual kurtis. Please share the price for a cotton kurti in emerald green with light embroidery. Normal delivery is fine, not urgent at all.',
  },
  {
    key: 'shawl',
    label: 'Roman Urdu Velvet Shawl',
    message:
      'Salam! Aap ki black velvet shawl bohat achi lagti hai. Is ki qemat kitni hai aur kya aap is pe gold ka kaam karwa sakte hain? Jaldi bhi nahi chahiye, bas quality achi honi chahiye.',
  },
];

export default function Navbar({ onLoadPreset }: NavbarProps) {
  const [presetsOpen, setPresetsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-white shadow-card">
            <Sparkles className="h-5 w-5 text-emerald-400" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <p className="font-serif text-lg font-semibold text-ink-900">ArtisanFlow AI</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <span className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-emerald-500" />
              Agentic AI Workspace
            </span>
          </div>
        </div>

        {/* Presets */}
        <div className="relative">
          <button
            onClick={() => setPresetsOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-ink-300 hover:bg-ink-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          >
            Load Sample Inquiry
            {presetsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {presetsOpen && (
            <div className="absolute right-0 z-50 mt-2 w-72 animate-reveal overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lift">
              {PRESETS.map((p) => (
                <button
                  key={p.key}
                  onClick={() => {
                    onLoadPreset(p.key);
                    setPresetsOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium text-ink-800 transition hover:bg-emerald-50 hover:text-emerald-800"
                >
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { PRESETS };
