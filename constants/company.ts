export const COMPANY = {
  /** Registered company name (displayed on PDFs and legal copy) */
  legalName: 'QUEENS CORNER CARS LIMITED',
  displayName: "Queen's Garage",
  tagline: 'Curated used cars & light vehicles',
  welcome:
    'Thank you for choosing Queen’s Garage. We are honoured to help you find your next vehicle or arrange professional services with clarity and care.',
  thankYou:
    'We appreciate your trust in Queens Corner Cars Limited. Our team will follow up with you shortly to confirm details and next steps.',
  address: 'United Kingdom',
  email: 'hello@queenscornercars.example',
  phone: '+44 20 0000 0000',
  hours: 'Mon–Sat 9:00–18:00',
  /** Structured rows for the Contact screen */
  openingHours: [
    { day: 'Monday – Friday', time: '9:00 – 18:00' },
    { day: 'Saturday', time: '9:00 – 16:00' },
    { day: 'Sunday', time: 'Closed' },
  ] as const,
} as const;
