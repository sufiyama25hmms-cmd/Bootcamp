export type UserRole = 'business' | 'truck_owner';

export const CONTACT_CONFIG = {
  // Replace with your live WhatsApp number (digits with country code, e.g. "919876543210")
  whatsappNumber: '',
  phoneDisplay: '[PHONE]',
  emailDisplay: '[EMAIL]',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_STEPS = [
  'Share details',
  'Get a quotation',
  'Confirm booking',
  'Delivery follow-up',
] as const;

export interface ServiceItem {
  title: string;
  description: string;
  price: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    title: 'Truck Booking Coordination',
    description: 'We find and coordinate a suitable partner vehicle.',
    price: '₹200–₹500 per completed booking.',
  },
  {
    title: 'Freight-Based Coordination',
    description: 'Coordination for an agreed share of the freight.',
    price: '5–8% of agreed freight.',
  },
  {
    title: 'Repeat Business Arrangements',
    description: 'Recurring transport requirements.',
    price: 'Custom quotation.',
  },
  {
    title: 'Delivery Follow-up',
    description: 'Status updates on your booking.',
    price: 'Included in the agreed fee unless separately quoted.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    lead: 'Local focus:',
    body: 'Panvel, Rasayani and Khopoli.',
  },
  {
    lead: 'Human support:',
    body: 'speak to a person, not only an app.',
  },
  {
    lead: 'Clear quotations:',
    body: 'fees stated before confirmation.',
  },
  {
    lead: 'One contact:',
    body: 'from enquiry to delivery follow-up.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does LoadLink own trucks?',
    answer: 'No. We connect you with independent transport partners.',
  },
  {
    question: 'Which areas do you serve?',
    answer: 'Our pilot covers Panvel, Rasayani and Khopoli.',
  },
  {
    question: 'Is a vehicle guaranteed?',
    answer: 'No. Availability is confirmed for each request.',
  },
  {
    question: 'How is freight calculated?',
    answer: 'It depends on route, distance, vehicle type, load, availability and other agreed terms.',
  },
  {
    question: 'Do you offer live GPS tracking?',
    answer: 'No. We provide delivery follow-ups.',
  },
  {
    question: 'What about payment and cancellation?',
    answer: 'Terms are shared and agreed before you confirm a booking.',
  },
];
