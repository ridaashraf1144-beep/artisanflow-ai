import { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Palette,
  ReceiptText,
  ListChecks,
  CalendarDays,
  Shirt,
  Sparkles,
  Truck,
  Layers,
} from 'lucide-react';
import type { AgentResult } from '../lib/types';

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm transition ${
        copied
          ? 'bg-emerald-500 text-white'
          : 'bg-ink-900 text-white hover:bg-ink-700'
      }`}
    >
      {copied ? <Check className="h-4 w-4" strokeWidth={3} /> : <Copy className="h-4 w-4" />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

function CardShell({
  icon,
  title,
  children,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <div className="animate-reveal rounded-2xl border border-ink-200/70 bg-white p-5 shadow-card sm:p-6" style={{ animationDelay: `${delay}ms` }}>
      <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-ink-900">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}

const levelBadge: Record<string, string> = {
  'Basic': 'bg-ink-100 text-ink-700',
  'Standard': 'bg-emerald-50 text-emerald-700',
  'Premium / Bridal': 'bg-maroon-50 text-maroon-700',
};

export default function OutputCards({ result }: { result: AgentResult }) {
  const { reply, swatches, quote, checklist } = result;

  return (
    <div className="flex flex-col gap-5">
      {/* 1. Ready-to-send reply */}
      <CardShell icon={<MessageCircle className="h-5 w-5 text-emerald-600" />} title="Ready-to-Send Reply" delay={0}>
        <div className="whitespace-pre-line rounded-xl bg-ink-50 p-4 text-sm leading-relaxed text-ink-800 ring-1 ring-ink-100">
          {reply}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-ink-500">Paste directly into WhatsApp or Instagram DM.</p>
          <CopyButton text={reply} label="Copy Reply" />
        </div>
      </CardShell>

      {/* 2. Color & thread pairing */}
      <CardShell icon={<Palette className="h-5 w-5 text-maroon-500" />} title="Color & Thread Pairing" delay={90}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((s) => (
            <div key={s.name + s.hex} className="group rounded-xl border border-ink-100 p-3 transition hover:border-ink-300 hover:shadow-sm">
              <div
                className="mb-2.5 h-14 w-full rounded-lg ring-1 ring-black/10 transition group-hover:scale-[1.03]"
                style={{ backgroundColor: s.hex }}
              />
              <p className="text-xs font-bold text-ink-900">{s.name}</p>
              <p className="text-[11px] font-medium text-ink-500">{s.hex.toUpperCase()}</p>
              <p className="mt-1 text-[11px] italic text-emerald-700">{s.threadShade}</p>
            </div>
          ))}
        </div>
      </CardShell>

      {/* 3. Order summary & quote */}
      <CardShell icon={<ReceiptText className="h-5 w-5 text-emerald-600" />} title="Order Summary & Quote" delay={180}>
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          {[
            { icon: <Shirt className="h-4 w-4" />, k: 'Item Type', v: quote.itemType },
            { icon: <Sparkles className="h-4 w-4" />, k: 'Fabric', v: quote.fabric },
            { icon: <Layers className="h-4 w-4" />, k: 'Customization Level', v: quote.customizationLevel },
            { icon: <CalendarDays className="h-4 w-4" />, k: 'Expected Dispatch', v: quote.dispatchDate },
            { icon: <Truck className="h-4 w-4" />, k: 'Recommended Courier', v: quote.courier },
          ].map((row) => (
            <div key={row.k} className="flex items-center justify-between gap-3 border-b border-dashed border-ink-100 pb-2.5">
              <span className="flex items-center gap-2 text-xs font-semibold text-ink-500">
                <span className="text-ink-400">{row.icon}</span> {row.k}
              </span>
              <span className={`text-sm font-bold text-ink-900 ${row.k === 'Customization Level' ? `rounded-full px-2.5 py-0.5 text-xs ${levelBadge[quote.customizationLevel]}` : ''}`}>
                {row.v}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-ink-100 pb-2.5">
            <span className="flex items-center gap-2 text-xs font-semibold text-ink-500">
              <span className="text-ink-400"><ReceiptText className="h-4 w-4" /></span> Occasion
            </span>
            <span className="text-sm font-bold text-ink-900">{quote.occasion}</span>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 rounded-xl bg-ink-900 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Estimated Price Range</p>
            <p className="font-serif text-xl font-semibold text-emerald-400">
              PKR {quote.priceMin.toLocaleString()} – {quote.priceMax.toLocaleString()}
            </p>
          </div>
          <CopyButton
            text={`ORDER CARD\n----------\nItem Type: ${quote.itemType}\nFabric: ${quote.fabric}\nCustomization: ${quote.customizationLevel}\nOccasion: ${quote.occasion}\nEstimated Price: PKR ${quote.priceMin.toLocaleString()} – ${quote.priceMax.toLocaleString()}\nExpected Dispatch: ${quote.dispatchDate}\nCourier: ${quote.courier}\n----------`}
            label="Copy Order Card"
          />
        </div>
      </CardShell>

      {/* 4. Seller action checklist */}
      <CardShell icon={<ListChecks className="h-5 w-5 text-maroon-500" />} title="Seller Action Checklist" delay={270}>
        <ul className="space-y-2.5">
          {checklist.map((item) => (
            <li key={item} className="flex items-start gap-2.5 rounded-xl bg-amber-50/60 p-3 text-sm font-medium text-ink-800 ring-1 ring-amber-100">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} />
              {item}
            </li>
          ))}
        </ul>
      </CardShell>
    </div>
  );
}
