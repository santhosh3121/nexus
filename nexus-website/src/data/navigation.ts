import type { NavItem, TrustStat } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Divisions', href: '#divisions' },
  { label: 'Material Order', href: '#materials' },
  { label: 'Process & Standards', href: '#standards' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: 'Earthworks (EAR)', href: '#divisions' },
  { label: 'Material Supply (MAT)', href: '#materials' },
  { label: 'Construction (CON)', href: '#divisions' },
];

export const HERO_TRUST_STATS: TrustStat[] = [
  { value: '3', label: 'Core Divisions' },
  { value: '12-Step', label: 'Job Control Standard' },
  { value: 'GST', label: 'Licensed & Registered' },
  { value: 'Hosur', label: '& Krishnagiri District' },
];
