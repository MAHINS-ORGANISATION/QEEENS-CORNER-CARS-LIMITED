export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const CONTACT_FAQ: FaqItem[] = [
  {
    id: '1',
    question: 'How do I enquire about a vehicle?',
    answer:
      'Browse vehicles and services in the app, add items to your order, and use the email button on this page to reach us. We will respond with next steps.',
  },
  {
    id: '2',
    question: 'Do I need to create an account?',
    answer:
      'No account is required. You can build a request in the app and contact us by email when you are ready.',
  },
  {
    id: '3',
    question: 'Where are you based?',
    answer:
      'We operate in the United Kingdom. Exact viewing or collection arrangements are confirmed when you get in touch.',
  },
  {
    id: '4',
    question: 'Can I arrange a viewing or test drive?',
    answer:
      'Yes. Mention your preferred vehicle and timing in your email and we will help coordinate subject to availability.',
  },
  {
    id: '5',
    question: 'Is my data stored in this app?',
    answer:
      'We do not collect analytics through the app. Contact is via your own email app when you tap to write to us.',
  },
];
