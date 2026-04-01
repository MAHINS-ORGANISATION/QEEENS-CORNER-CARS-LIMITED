import { AppImages } from '@/constants/app-images';

export type Vehicle = {
  id: string;
  title: string;
  subtitle: string;
  image: number;
  gallery: number[];
  year: string;
  mileage: string;
  fuel: string;
  transmission: string;
  body: string;
  color: string;
  engine: string;
  doors: string;
  features: string[];
  /** Accent color used for UI highlights on this vehicle's detail card */
  accentGradient: [string, string];
};

export const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    title: 'Executive Saloon',
    subtitle: 'Refined comfort, motorway-ready',
    image: AppImages.v1Main,
    gallery: [
      AppImages.v1g1,
      AppImages.v1g2,
    ],
    year: '2021',
    mileage: '42,000 mi',
    fuel: 'Petrol hybrid',
    transmission: 'Automatic',
    body: 'Saloon',
    color: 'Midnight Blue',
    engine: '2.0L Inline-4 Turbo',
    doors: '4',
    features: ['Heated leather seats', 'Adaptive cruise', 'Parking sensors', 'Apple CarPlay'],
    accentGradient: ['#1a2a6c', '#b21f1f'],
  },
  {
    id: 'v2',
    title: 'Urban Crossover',
    subtitle: 'Elevated seating, city-smart',
    image: AppImages.v2Main,
    gallery: [
      AppImages.v2g1,
      AppImages.v2g2,
    ],
    year: '2020',
    mileage: '51,000 mi',
    fuel: 'Petrol',
    transmission: 'Automatic',
    body: 'SUV / Crossover',
    color: 'Pearl White',
    engine: '1.5L Turbo',
    doors: '5',
    features: ['Panoramic roof', 'Blind-spot monitor', 'Keyless entry', 'DAB radio'],
    accentGradient: ['#0f2027', '#2c5364'],
  },
  {
    id: 'v3',
    title: 'Compact Hatch',
    subtitle: 'Nimble, efficient, easy to park',
    image: AppImages.v3Main,
    gallery: [
      AppImages.v3g1,
      AppImages.v3g2,
    ],
    year: '2019',
    mileage: '38,000 mi',
    fuel: 'Petrol',
    transmission: 'Manual',
    body: 'Hatchback',
    color: 'Candy Red',
    engine: '1.0L 3-Cylinder',
    doors: '5',
    features: ['Touchscreen infotainment', 'Lane assist', 'LED headlights', 'Bluetooth'],
    accentGradient: ['#c31432', '#240b36'],
  },
  {
    id: 'v4',
    title: 'Touring Estate',
    subtitle: 'Space for family and luggage',
    image: AppImages.v4Main,
    gallery: [
      AppImages.v4g1,
      AppImages.v4g2,
    ],
    year: '2022',
    mileage: '28,000 mi',
    fuel: 'Diesel',
    transmission: 'Automatic',
    body: 'Estate',
    color: 'Graphite Grey',
    engine: '2.0L TDI',
    doors: '5',
    features: ['Roof rails', 'Electric tailgate', 'Matrix LED lights', 'Navigation'],
    accentGradient: ['#232526', '#414345'],
  },
  {
    id: 'v5',
    title: 'Light Van',
    subtitle: 'Practical load area, work-ready',
    image: AppImages.v5Main,
    gallery: [
      AppImages.v5g1,
      AppImages.v5g2,
    ],
    year: '2018',
    mileage: '76,000 mi',
    fuel: 'Diesel',
    transmission: 'Manual',
    body: 'Light commercial',
    color: 'Glacier White',
    engine: '1.6L dCi',
    doors: '3',
    features: ['Ply-lined load bay', 'Rear parking camera', 'Air conditioning', 'Bulkhead'],
    accentGradient: ['#396afc', '#2948ff'],
  },
  {
    id: 'v6',
    title: 'Premium Coupé',
    subtitle: 'Striking lines, spirited performance',
    image: AppImages.v6Main,
    gallery: [
      AppImages.v6g1,
      AppImages.v6g2,
    ],
    year: '2021',
    mileage: '19,500 mi',
    fuel: 'Petrol',
    transmission: 'Automatic',
    body: 'Coupé',
    color: 'Obsidian Black',
    engine: '3.0L V6 Twin-Turbo',
    doors: '2',
    features: ['Sport exhaust', 'Carbon fibre trim', 'Heads-up display', 'Harman Kardon audio'],
    accentGradient: ['#654ea3', '#eaafc8'],
  },
];
