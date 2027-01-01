export const site = {
  name: 'MakeMyAgent',
  wordmark: 'makemyagent',
  parent: 'Zenblox Super Intelligence',
  parentShort: 'Zenblox',
  parentUrl: 'https://www.zenblox.in',
  offer: {
    price: '₹15,000',
    priceWords: 'Fifteen thousand rupees',
    per: 'per agent',
    headline: 'Flat ₹15,000 per agent.',
    short: 'Flat ₹15,000 per agent',
  },
  contact: {
    founder: 'Viral Shah',
    founderRole: 'Founder & CEO, Zenblox Super Intelligence',
    email: 'viral.shah@zenblox.in',
    phoneDisplay: '+91 72840 61570',
    phoneTel: '+917284061570',
    whatsapp: '917284061570',
  },
  offices: [
    {
      city: 'Anand, Gujarat',
      lines: ['1F 02, Manekvadi, Opp. Bank of India', 'Dr. Cook Road, Anand, Gujarat 388001'],
      label: 'Registered office',
    },
    {
      city: 'Mumbai, Maharashtra',
      lines: ['201, Aniket Apartment, Daulat Nagar', 'Borivali (W), Mumbai, Maharashtra 400051'],
      label: 'Office',
    },
  ],
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi MakeMyAgent team, I'd like to explore an AI agent for my business.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body: string): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function telUrl(): string {
  return `tel:${site.contact.phoneTel}`;
}
