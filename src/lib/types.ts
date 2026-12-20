export type ReplyLanguage = 'english' | 'roman-urdu' | 'bilingual';

export interface BusinessRules {
  basePrice: number;
  deliveryDaysMin: number;
  deliveryDaysMax: number;
  courier: 'TCS' | 'Leopards';
}

export interface ColorSwatch {
  name: string;
  hex: string;
  threadShade: string;
}

export interface OrderQuote {
  itemType: string;
  customizationLevel: 'Basic' | 'Standard' | 'Premium / Bridal';
  priceMin: number;
  priceMax: number;
  dispatchDate: string;
  courier: string;
  fabric: string;
  occasion: string;
}

export interface AgentResult {
  reply: string;
  swatches: ColorSwatch[];
  quote: OrderQuote;
  checklist: string[];
  detected: {
    garment: string;
    fabric: string;
    colors: string[];
    urgency: 'normal' | 'urgent';
    asksPrice: boolean;
  };
}
