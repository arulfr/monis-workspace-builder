export interface DeskOption {
  id: string;
  name: string;
  dimensions: string;
  weeklyPrice: number;
  color: string;
  isStanding?: boolean;
}

export interface ChairOption {
  id: string;
  name: string;
  tagline: string;
  weeklyPrice: number;
  accentColor: string;
}

export interface AccessoryOption {
  id: string;
  name: string;
  category: 'Tech' | 'Comfort' | 'Vibe';
  weeklyPrice: number;
}

export const DESKS: DeskOption[] = [
  {
    id: 'desk-teak',
    name: 'Bali Teak Minimalist Desk',
    dimensions: '140 × 70 cm',
    weeklyPrice: 18,
    color: '#D97706',
  },
  {
    id: 'desk-standing',
    name: 'Electric Dual-Motor Standing Desk',
    dimensions: '160 × 80 cm',
    weeklyPrice: 32,
    color: '#334155',
    isStanding: true,
  },
  {
    id: 'desk-corner',
    name: 'Studio Executive Wide Desk',
    dimensions: '180 × 80 cm',
    weeklyPrice: 28,
    color: '#78350F',
  },
];

export const CHAIRS: ChairOption[] = [
  {
    id: 'chair-ergo',
    name: 'AeroMesh Ergonomic Pro',
    tagline: 'Lumbar support for 8h+ sprints',
    weeklyPrice: 22,
    accentColor: '#0F172A',
  },
  {
    id: 'chair-task',
    name: 'Nordic Cushion Task Chair',
    tagline: 'Lightweight & breathable',
    weeklyPrice: 14,
    accentColor: '#0284C7',
  },
  {
    id: 'chair-exec',
    name: 'Lounge Leather Executive',
    tagline: 'High-back plush comfort',
    weeklyPrice: 26,
    accentColor: '#92400E',
  },
];

export const ACCESSORIES: AccessoryOption[] = [
  { id: 'acc-monitor-27', name: '27" 4K USB-C Monitor', category: 'Tech', weeklyPrice: 25 },
  { id: 'acc-dual-monitor', name: 'Secondary 24" Vertical Monitor', category: 'Tech', weeklyPrice: 18 },
  { id: 'acc-lamp', name: 'Architect Warm Task Lamp', category: 'Comfort', weeklyPrice: 6 },
  { id: 'acc-plant', name: 'Monstera Deliciosa Pot', category: 'Vibe', weeklyPrice: 5 },
  { id: 'acc-coffee', name: 'Espresso Capsule Machine', category: 'Vibe', weeklyPrice: 15 },
];