import { AppImages } from '@/constants/app-images';

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  body: string;
  image: number;
  category: string;
  categoryColor: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'What to check on a used car in ten minutes',
    excerpt: 'A calm walk-around that highlights the essentials before a test drive.',
    readTime: '4 min read',
    category: 'Buying guide',
    categoryColor: '#667eea',
    image: AppImages.blog1,
    body: `Start with tyres and brakes — even wear suggests balanced use. Look at panel gaps and paint edges for consistency. Inside, check electrics: windows, lights on the dash, and air conditioning. On the move, listen for knocks over speed bumps and note how the gearbox shifts.\n\nWe always recommend a professional inspection before purchase; use this list as your first filter.`,
  },
  {
    id: 'b2',
    title: 'Understanding service history',
    excerpt: 'Why stamps, invoices, and mileage patterns matter more than age alone.',
    readTime: '3 min read',
    category: 'Knowledge',
    categoryColor: '#f5576c',
    image: AppImages.blog2,
    body: `Service history tells a story: regular oil changes, cambelt intervals, and brake work at sensible mileages. Gaps aren't always bad — sometimes a car sat unused — but they should be explained.\n\nAsk for invoices where stamps are missing; reputable sellers keep records.`,
  },
  {
    id: 'b3',
    title: 'Light commercial vehicles: daily checks',
    excerpt: 'Keep vans dependable with a simple weekly routine.',
    readTime: '3 min read',
    category: 'Maintenance',
    categoryColor: '#43e97b',
    image: AppImages.blog3,
    body: `Tyres, lights, fluids, and load security — in that order. Vans work harder than most cars; small issues become downtime fast.\n\nWe help buyers choose light commercials that match payload needs without overspending on capacity they will not use.`,
  },
  {
    id: 'b4',
    title: 'First-time car buyer essentials',
    excerpt: 'Everything you need to know before your first vehicle purchase.',
    readTime: '5 min read',
    category: 'Buying guide',
    categoryColor: '#4facfe',
    image: AppImages.blog4,
    body: `Insurance, road tax, MOT — these three must be in place before you drive away. Budget for them alongside the vehicle itself.\n\nChoose a car with low insurance group and reasonable running costs. We can help you find vehicles that are perfect for new drivers.`,
  },
];
