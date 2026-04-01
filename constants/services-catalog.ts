import { AppImages } from '@/constants/app-images';

/** One block in the service detail screen */
export type ServiceDetailSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServiceItem = {
  id: string;
  title: string;
  /** Short line for list cards */
  description: string;
  /** Ionicons glyph name */
  icon: string;
  /** Gradient for the icon background */
  gradient: [string, string];
  /** Supporting image */
  image: number;
  /** Lead paragraph for the detail modal */
  overview: string;
  /** Organised sections (what’s included, process, etc.) */
  sections: ServiceDetailSection[];
};

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Pre-purchase inspection',
    description:
      'Structured mechanical and cosmetic report before you commit — peace of mind before the handshake.',
    icon: 'search-outline',
    gradient: ['#667eea', '#764ba2'],
    image: AppImages.service1,
    overview:
      'A thorough inspection before you buy gives you a clear picture of the vehicle’s condition. You receive a structured report you can rely on when deciding whether to proceed, negotiate, or walk away.',
    sections: [
      {
        title: 'What we look at',
        bullets: [
          'Engine, transmission, and drivetrain checks',
          'Brakes, suspension, steering, and tyres',
          'Electrical systems, lights, and infotainment',
          'Bodywork, paint, and obvious corrosion',
          'Interior condition and basic safety items',
        ],
      },
      {
        title: 'How it works',
        paragraphs: [
          'We arrange a suitable time to inspect the vehicle at the seller’s location or agreed premises.',
          'Findings are compiled into a clear report with plain-language notes so you know what matters most.',
        ],
      },
      {
        title: 'Good to know',
        paragraphs: [
          'This service supports informed buying decisions — it does not replace your own test drive or legal checks (e.g. title, finance).',
        ],
      },
    ],
  },
  {
    id: 's2',
    title: 'Vehicle sourcing',
    description:
      'Tell us your brief — we locate, shortlist, and present vehicles that match your exact criteria.',
    icon: 'car-sport-outline',
    gradient: ['#f093fb', '#f5576c'],
    image: AppImages.service2,
    overview:
      'Save time searching listings and messaging sellers. We take your budget, priorities, and must-haves, then shortlist options that fit — so you can focus on the best candidates.',
    sections: [
      {
        title: 'Your brief',
        bullets: [
          'Budget range and preferred body style',
          'Fuel type, transmission, and mileage',
          'Must-have features and colour preferences',
          'Timeline and location preferences',
        ],
      },
      {
        title: 'What you get',
        paragraphs: [
          'We search the market for vehicles that match your criteria and present a shortlist with key facts and photos.',
          'You can ask questions and request deeper checks on any shortlisted vehicle before you commit.',
        ],
      },
      {
        title: 'Ideal if you',
        bullets: [
          'Want a curated shortlist instead of endless scrolling',
          'Need help comparing similar options',
          'Are buying from out of area and want a second pair of eyes',
        ],
      },
    ],
  },
  {
    id: 's3',
    title: 'Delivery & handover',
    description:
      'Coordinated collection or UK-wide delivery with a guided vehicle handover at your convenience.',
    icon: 'paper-plane-outline',
    gradient: ['#4facfe', '#00f2fe'],
    image: AppImages.service3,
    overview:
      'Whether you collect from us or we arrange delivery, we coordinate timing and handover so you know what to expect — including a walkthrough of the vehicle’s main controls and paperwork.',
    sections: [
      {
        title: 'What we coordinate',
        bullets: [
          'Collection or delivery windows that suit you',
          'Handover checklist and key documents',
          'Basic orientation (controls, fuel, charging if applicable)',
        ],
      },
      {
        title: 'Delivery',
        paragraphs: [
          'UK-wide delivery can be arranged where available. Distance, timing, and any third-party costs are agreed with you upfront.',
        ],
      },
      {
        title: 'Good to know',
        paragraphs: [
          'Exact terms depend on the vehicle and your location — we’ll confirm everything before you confirm.',
        ],
      },
    ],
  },
  {
    id: 's4',
    title: 'Part-exchange assistance',
    description:
      'Seamless documentation support and fair evaluation to transition from your current vehicle.',
    icon: 'swap-horizontal-outline',
    gradient: ['#43e97b', '#38f9d7'],
    image: AppImages.service4,
    overview:
      'Moving from your current car to your next one should feel straightforward. We help you understand what your part-exchange might be worth and how to handle paperwork and handover smoothly.',
    sections: [
      {
        title: 'How we help',
        bullets: [
          'Guidance on preparing your vehicle for appraisal',
          'Support with documentation and handover steps',
          'Clear communication between you and the buyer',
        ],
      },
      {
        title: 'Valuation',
        paragraphs: [
          'Figures depend on condition, mileage, and market demand. We aim for transparency so you can compare options with confidence.',
        ],
      },
      {
        title: 'Note',
        paragraphs: [
          'Final part-exchange values are subject to inspection and agreement at the time of purchase.',
        ],
      },
    ],
  },
  {
    id: 's5',
    title: 'Aftercare plan',
    description:
      'Scheduled check-ins, maintenance reminders, and ongoing support after your purchase.',
    icon: 'shield-checkmark-outline',
    gradient: ['#fa709a', '#fee140'],
    image: AppImages.service5,
    overview:
      'Your relationship with us doesn’t end at handover. We offer structured follow-up so you stay on top of maintenance and feel supported in the first months of ownership.',
    sections: [
      {
        title: 'What’s included',
        bullets: [
          'Scheduled check-in reminders (as agreed)',
          'Tips for maintenance intervals and seasonal checks',
          'A direct line for questions about your vehicle',
        ],
      },
      {
        title: 'How it works',
        paragraphs: [
          'We agree a simple plan after purchase — what you need, how often we touch base, and how you prefer to be contacted.',
        ],
      },
      {
        title: 'Scope',
        paragraphs: [
          'Aftercare covers guidance and support. Servicing and repairs are arranged separately with your chosen workshop unless otherwise agreed.',
        ],
      },
    ],
  },
  {
    id: 's6',
    title: 'Finance introduction',
    description:
      'Introduction to regulated finance partners — flexible options subject to status and eligibility.',
    icon: 'wallet-outline',
    gradient: ['#a18cd1', '#fbc2eb'],
    image: AppImages.service6,
    overview:
      'If you need finance, we can introduce you to regulated partners who may offer options suited to your profile. We do not provide financial advice — you’ll deal directly with the lender for terms and eligibility.',
    sections: [
      {
        title: 'What we do',
        bullets: [
          'Introduction to regulated finance partners',
          'Help with the initial enquiry process',
          'Clarity on what information you may need to provide',
        ],
      },
      {
        title: 'What we don’t do',
        paragraphs: [
          'We are not a lender or broker. Credit is subject to status, affordability checks, and the lender’s criteria. Terms, APR, and monthly payments are set by the finance provider.',
        ],
      },
      {
        title: 'Your next step',
        paragraphs: [
          'If you add this service to your order, we’ll outline how to proceed with an introduction — always at your pace and with no obligation.',
        ],
      },
    ],
  },
];
