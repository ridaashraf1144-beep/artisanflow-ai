import type {
  AgentResult,
  BusinessRules,
  ColorSwatch,
  OrderQuote,
  ReplyLanguage,
} from './types';

/* ------------------------------------------------------------------ */
/*  Keyword dictionaries — the "brain" of the local mock agent.        */
/*  Everything runs 100% in the browser; no API key required.          */
/* ------------------------------------------------------------------ */

const GARMENTS: Record<string, { label: string; base: number; level: OrderQuote['customizationLevel'] }> = {
  bridal: { label: 'Bridal Suit', base: 24000, level: 'Premium / Bridal' },
  'shaadi': { label: 'Bridal Suit', base: 24000, level: 'Premium / Bridal' },
  walima: { label: 'Walima Outfit', base: 22000, level: 'Premium / Bridal' },
  mehndi: { label: 'Mehndi Outfit', base: 18000, level: 'Premium / Bridal' },
  shawl: { label: 'Velvet Shawl', base: 6500, level: 'Standard' },
  kurti: { label: 'Casual Kurti', base: 3500, level: 'Basic' },
  kurta: { label: 'Men’s Kurta', base: 4500, level: 'Standard' },
  '3piece': { label: '3-Piece Suit', base: 8500, level: 'Standard' },
  'two-piece': { label: '2-Piece Suit', base: 7000, level: 'Standard' },
  maxy: { label: 'Maxi Dress', base: 9500, level: 'Standard' },
  frock: { label: 'Party Frock', base: 9000, level: 'Standard' },
  dupatta: { label: 'Dupatta', base: 2500, level: 'Basic' },
  lehenga: { label: 'Lehenga', base: 28000, level: 'Premium / Bridal' },
};

const FABRICS: Record<string, { label: string; multiplier: number }> = {
  velvet: { label: 'Velvet', multiplier: 1.6 },
  silk: { label: 'Silk', multiplier: 1.5 },
  'raw silk': { label: 'Raw Silk', multiplier: 1.55 },
  organza: { label: 'Organza', multiplier: 1.45 },
  chiffon: { label: 'Chiffon', multiplier: 1.2 },
  lawn: { label: 'Lawn', multiplier: 1.0 },
  cotton: { label: 'Cotton', multiplier: 1.0 },
  khaddar: { label: 'Khaddar', multiplier: 1.1 },
  net: { label: 'Net', multiplier: 1.3 },
  jamawar: { label: 'Jamawar', multiplier: 1.7 },
};

const COLOR_PALETTES: Record<string, ColorSwatch[]> = {
  maroon: [
    { name: 'Deep Maroon', hex: '#6B1F2A', threadShade: 'Coats Marlitt M-312' },
    { name: 'Antique Gold', hex: '#C9A24B', threadShade: 'Anchor 298' },
    { name: 'Blush Rose', hex: '#D9A6A0', threadShade: 'DMC 3712' },
    { name: 'Ivory Pearl', hex: '#F3EBDD', threadShade: 'Coats A-107' },
  ],
  black: [
    { name: 'Onyx Black', hex: '#1B1B1E', threadShade: 'Coats A-966' },
    { name: 'Emerald', hex: '#0F7B5F', threadShade: 'Anchor 618' },
    { name: 'Champagne Gold', hex: '#D6B87C', threadShade: 'DMC 712' },
    { name: 'Gunmetal', hex: '#5A626B', threadShade: 'Coats M-204' },
  ],
  emerald: [
    { name: 'Royal Emerald', hex: '#0E5E48', threadShade: 'Anchor 618' },
    { name: 'Antique Copper', hex: '#A9613B', threadShade: 'DMC 3776' },
    { name: 'Pearl Cream', hex: '#F1E7D4', threadShade: 'Coats A-107' },
    { name: 'Deep Teal', hex: '#14555A', threadShade: 'Coats M-155' },
  ],
  navy: [
    { name: 'Midnight Navy', hex: '#1E2A4A', threadShade: 'Coats M-132' },
    { name: 'Silver Grey', hex: '#C0C6CE', threadShade: 'Anchor 501' },
    { name: 'Ice Blue', hex: '#A9C4D8', threadShade: 'DMC 3766' },
    { name: 'Ruby Accent', hex: '#9B2743', threadShade: 'Coats M-312' },
  ],
  white: [
    { name: 'Ivory Pearl', hex: '#F3EBDD', threadShade: 'Coats A-107' },
    { name: 'Blush Rose', hex: '#D9A6A0', threadShade: 'DMC 3712' },
    { name: 'Sage Green', hex: '#A8B8A0', threadShade: 'Anchor 268' },
    { name: 'Warm Taupe', hex: '#B7A693', threadShade: 'Coats M-118' },
  ],
  green: [
    { name: 'Royal Emerald', hex: '#0E5E48', threadShade: 'Anchor 618' },
    { name: 'Antique Gold', hex: '#C9A24B', threadShade: 'DMC 712' },
    { name: 'Deep Maroon', hex: '#6B1F2A', threadShade: 'Coats M-312' },
    { name: 'Pearl Cream', hex: '#F1E7D4', threadShade: 'Coats A-107' },
  ],
  red: [
    { name: 'Signature Red', hex: '#A32638', threadShade: 'Coats M-318' },
    { name: 'Antique Gold', hex: '#C9A24B', threadShade: 'DMC 712' },
    { name: 'Deep Maroon', hex: '#6B1F2A', threadShade: 'Coats M-312' },
    { name: 'Ivory Pearl', hex: '#F3EBDD', threadShade: 'Coats A-107' },
  ],
  gold: [
    { name: 'Champagne Gold', hex: '#D6B87C', threadShade: 'DMC 712' },
    { name: 'Warm Ivory', hex: '#F3EBDD', threadShade: 'Coats A-107' },
    { name: 'Antique Copper', hex: '#A9613B', threadShade: 'DMC 3776' },
    { name: 'Deep Maroon', hex: '#6B1F2A', threadShade: 'Coats M-312' },
  ],
  default: [
    { name: 'Dusty Rose', hex: '#C88C8C', threadShade: 'DMC 3712' },
    { name: 'Sage Green', hex: '#A8B8A0', threadShade: 'Anchor 268' },
    { name: 'Warm Taupe', hex: '#B7A693', threadShade: 'Coats M-118' },
    { name: 'Pearl Cream', hex: '#F1E7D4', threadShade: 'Coats A-107' },
  ],
};

const URGENCY_WORDS = ['urgent', 'jaldi', 'foran', 'asap', 'kal', 'tomorrow', 'emergency'];
const PRICE_WORDS = ['price', 'rate', 'qemat', 'keemat', 'kitna', 'cost', 'budget'];

/* ------------------------------------------------------------------ */
/*  Detection helpers                                                  */
/* ------------------------------------------------------------------ */

function detectFirst(text: string, dict: Record<string, unknown>): string | null {
  for (const key of Object.keys(dict)) {
    if (text.includes(key)) return key;
  }
  return null;
}

function detectColors(text: string): string[] {
  const colorKeys = ['maroon', 'black', 'emerald', 'navy', 'white', 'off-white', 'green', 'red', 'gold', 'blue', 'grey', 'gray'];
  const found: string[] = [];
  for (const c of colorKeys) {
    if (text.includes(c.replace('-', '')) || text.includes(c)) found.push(c);
  }
  return [...new Set(found)];
}

function pickPalette(colors: string[], fabric: string): ColorSwatch[] {
  const paletteMap: Record<string, string> = {
    maroon: 'maroon', black: 'black', emerald: 'emerald', green: 'emerald',
    navy: 'navy', blue: 'navy', white: 'white', 'off-white': 'white',
    red: 'red', gold: 'gold', grey: 'default', gray: 'default',
  };
  for (const c of colors) {
    const key = paletteMap[c];
    if (key && key !== 'default') return COLOR_PALETTES[key];
  }
  // Fabric-based fallbacks
  if (fabric === 'Velvet') return COLOR_PALETTES.maroon;
  if (fabric === 'Silk' || fabric === 'Raw Silk') return COLOR_PALETTES.gold;
  if (fabric === 'Organza' || fabric === 'Net') return COLOR_PALETTES.white;
  return COLOR_PALETTES.default;
}

/* ------------------------------------------------------------------ */
/*  Reply drafting — English / Roman Urdu / Bilingual                  */
/* ------------------------------------------------------------------ */

const fmt = (n: number) => `PKR ${n.toLocaleString('en-PK')}`;

function draftEnglish(garment: string, fabric: string, min: number, max: number, dMin: number, dMax: number, courier: string, urgent: boolean, asksPrice: boolean): string {
  const greeting = 'Assalam o Alaikum! 🌸';
  const lead = `Thank you so much for reaching out. We'd love to craft this ${garment.toLowerCase()} for you.`;
  const fabricLine = fabric !== 'Cotton' ? ` The ${fabric.toLowerCase()} base we use is premium quality with hand-finished detailing.` : ' We use premium quality fabric with hand-finished detailing.';
  const priceLine = asksPrice || true
    ? `For this design, the estimated price is ${fmt(min)} – ${fmt(max)} depending on final customization.`
    : '';
  const delivery = ` Delivery usually takes ${dMin}–${dMax} days${urgent ? ' — we can prioritise your order for slightly faster dispatch' : ''}, shipped via ${courier} all over Pakistan.`;
  const cta = ' Please share your measurements (chest, length, sleeves) and we’ll confirm everything. JazakAllah! 💛';
  return [greeting, lead, fabricLine.trim(), priceLine, delivery, cta].filter(Boolean).join(' ');
}

function draftRomanUrdu(garment: string, fabric: string, min: number, max: number, dMin: number, dMax: number, courier: string, urgent: boolean): string {
  const greeting = 'Assalam o Alaikum! 🌸';
  const lead = `Bohat shukriya humse rabta karne ka. Aap ke liye yeh ${garment.toLowerCase()} banana humare liye khushi ki baat hai.`;
  const fabricLine = fabric !== 'Cotton'
    ? ` Hum ${fabric.toLowerCase()} ka premium quality use karte hain, hand-finished detailing ke saath.`
    : ' Hum premium quality fabric use karte hain, hand-finished detailing ke saath.';
  const priceLine = `Is design ka estimated price ${fmt(min)} se ${fmt(max)} tak hai, final customization par depend karta hai.`;
  const delivery = ` Delivery mein taqreeban ${dMin} se ${dMax} din lagte hain${urgent ? ' — aap ka order hum prioritise kar sakte hain thora foran dispatch ke liye' : ''}, aur ${courier} ke zariye poore Pakistan mein bhejte hain.`;
  const cta = ' Apni measurements (chest, length, sleeves) share kar dein, hum sab confirm kar denge. JazakAllah! 💛';
  return [greeting, lead, fabricLine.trim(), priceLine, delivery, cta].filter(Boolean).join(' ');
}

function draftBilingual(
  garment: string, fabric: string, min: number, max: number,
  dMin: number, dMax: number, courier: string, urgent: boolean, asksPrice: boolean,
): string {
  return `${draftEnglish(garment, fabric, min, max, dMin, dMax, courier, urgent, asksPrice)}\n\n---\n\n${draftRomanUrdu(garment, fabric, min, max, dMin, dMax, courier, urgent)}`;
}

/* ------------------------------------------------------------------ */
/*  Checklist builder                                                  */
/* ------------------------------------------------------------------ */

function buildChecklist(garment: string, urgent: boolean, customization: OrderQuote['customizationLevel'], priceMin: number): string[] {
  const items = [
    'Confirm exact chest / length / sleeve measurements with the customer',
    `Collect 50% advance payment (${fmt(Math.round(priceMin / 2 / 50) * 50)}+) before cutting`,
    'Check thread & fabric stock before confirming the delivery date',
  ];
  if (customization === 'Premium / Bridal') {
    items[2] = 'Check thread & zardozi stock — bridal handwork needs extra spools';
  }
  if (urgent) {
    items.push('Flag as URGENT — lock a slot in the tailoring queue today');
  }
  return items;
}

/* ------------------------------------------------------------------ */
/*  Main local engine                                                  */
/* ------------------------------------------------------------------ */

export function runLocalAgent(message: string, language: ReplyLanguage, rules: BusinessRules): AgentResult {
  const text = message.toLowerCase();

  const garmentKey = detectFirst(text, GARMENTS);
  const fabricKey = detectFirst(text, FABRICS);
  const colors = detectColors(text);

  const garmentInfo = garmentKey ? GARMENTS[garmentKey] : { label: 'Custom Stitched Outfit', base: rules.basePrice, level: 'Standard' as const };
  const fabricInfo = fabricKey ? FABRICS[fabricKey] : { label: 'Cotton', multiplier: 1.0 };

  const urgent = URGENCY_WORDS.some((w) => text.includes(w));
  const asksPrice = PRICE_WORDS.some((w) => text.includes(w));

  // Customization bump: heavy embroidery / bridal keywords push the price up
  const heavy = ['bridal', 'zardozi', 'handwork', 'embroider', 'kaam', 'heavy', 'wedding', 'shaadi'].some((w) => text.includes(w));
  const base = garmentInfo.base * fabricInfo.multiplier * (heavy ? 1.15 : 1) * (rules.basePrice !== 3500 ? rules.basePrice / 3500 : 1);
  const priceMin = Math.round(base / 500) * 500;
  const priceMax = Math.round((base * 1.3) / 500) * 500;

  const dMin = urgent ? Math.max(3, Math.round(rules.deliveryDaysMin * 0.6)) : rules.deliveryDaysMin;
  const dMax = urgent ? Math.max(6, Math.round(rules.deliveryDaysMax * 0.6)) : rules.deliveryDaysMax;

  const dispatch = new Date();
  dispatch.setDate(dispatch.getDate() + dMin);
  const dispatchDate = dispatch.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  const swatches = pickPalette(colors, fabricInfo.label);

  const quote: OrderQuote = {
    itemType: garmentInfo.label,
    customizationLevel: heavy && garmentInfo.level === 'Standard' ? 'Premium / Bridal' : garmentInfo.level,
    priceMin,
    priceMax,
    dispatchDate,
    courier: rules.courier,
    fabric: fabricInfo.label,
    occasion: garmentKey && ['bridal', 'shaadi', 'walima', 'mehndi'].includes(garmentKey) ? 'Wedding / Occasion' : 'Everyday / Casual',
  };

  const draftArgs = [garmentInfo.label, fabricInfo.label, priceMin, priceMax, dMin, dMax, rules.courier, urgent, asksPrice] as const;

  let reply: string;
  if (language === 'english') reply = draftEnglish(...draftArgs);
  else if (language === 'roman-urdu')
    reply = draftRomanUrdu(garmentInfo.label, fabricInfo.label, priceMin, priceMax, dMin, dMax, rules.courier, urgent);
  else reply = draftBilingual(...draftArgs);

  return {
    reply,
    swatches,
    quote,
    checklist: buildChecklist(garmentInfo.label, urgent, quote.customizationLevel, priceMin),
    detected: {
      garment: garmentInfo.label,
      fabric: fabricInfo.label,
      colors: colors.length ? colors : ['neutral'],
      urgency: urgent ? 'urgent' : 'normal',
      asksPrice,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Optional live upgrade — plug in a Gemini API key later.            */
/*                                                                     */
/*  HOW TO ENABLE (when ready):                                        */
/*   1. Get a key from https://aistudio.google.com/apikey              */
/*   2. Add it to a .env file as:  VITE_GEMINI_API_KEY=your_key_here   */
/*   3. In App.tsx, swap `runLocalAgent(...)` for                      */
/*      `await generateWithGeminiAPI(message, language, rules)`        */
/*                                                                     */
/*  The app ALWAYS falls back to runLocalAgent on any error, so the    */
/*  demo keeps working even without a key.                             */
/* ------------------------------------------------------------------ */

export async function generateWithGeminiAPI(
  message: string,
  language: ReplyLanguage,
  rules: BusinessRules,
): Promise<AgentResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (!apiKey) {
    // No key configured → use the local keyword engine (never fails).
    return runLocalAgent(message, language, rules);
  }

  try {
    // PLACEHOLDER: replace with a real fetch to the Gemini endpoint, e.g.
    //   POST https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
    // Then map the model's JSON onto an AgentResult and return it.
    return runLocalAgent(message, language, rules);
  } catch {
    // Any network / parsing error → graceful local fallback.
    return runLocalAgent(message, language, rules);
  }
}
