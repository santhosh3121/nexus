import { ASSETS } from '../assets';
import type { DivisionCardData, DivisionDetail, ModalDivisionKey } from '../types';

export const DIVISIONS: DivisionCardData[] = [
  {
    id: 'earthworks',
    badge: 'DIVISION 1 • NDI-YY-EAR',
    title: 'Earthworks',
    tagline: 'From raw land to ready ground.',
    description:
      'End-to-end site preparation and bulk earthmoving controlled by topographical surveys, benchmark verification, and compaction testing.',
    imageSrc: ASSETS.survey,
    imageAlt: 'Survey drawing',
    imageDataPic: 'Survey',
    theme: 'light',
    features: [
      'Site Inspection & Topographical Survey',
      'Land Clearing, Topsoil Stripping & Scraping',
      'Excavation, Cut-and-Fill & Compaction Control',
      'Rough/Fine Grading & Drainage Control',
      'Rock blasting by licensed contractors (Explosives Act, 1884)',
    ],
    fleetAndPlant: [
      'Bulldozer',
      'Motor Grader',
      'Excavator',
      'Wheel Loader',
      'Motor Scraper',
      'Tipper',
      'Compactor',
    ],
    actionLabel: 'View Operating Procedure',
    actionType: 'modal',
    modalKey: 'earthworks',
  },
  {
    id: 'material-supply',
    badge: 'DIVISION 2 • NDI-YY-MAT',
    title: 'Material Supply',
    tagline: 'Right material. Right quantity.',
    description:
      'Weighbridge-verified sourcing and timely site delivery of graded aggregates and sands from separate, labeled stockyard bays.',
    imageSrc: ASSETS.materials['M-Sand'],
    imageAlt: 'M-Sand drawing',
    imageDataPic: 'M-Sand',
    theme: 'dark',
    supplySteps: [
      { label: '1. Load' },
      { label: '2. Weigh' },
      { label: '3. Dispatch' },
      { label: '4. Unload' },
      { label: '5. Sign', highlight: true },
    ],
    features: [
      '20 MM VSI, 6 MM, Dust, Air Wash, M-Sand & P-Sand',
      'Separate, clean bays with drainage fall',
      'Weighbridge slips & delivery challan proof',
    ],
    actionLabel: 'Configure Material Order',
    actionType: 'link',
    href: '#materials',
  },
  {
    id: 'construction',
    badge: 'DIVISION 3 • NDI-YY-CON',
    title: 'Construction',
    tagline: 'Built to the approved drawing.',
    description:
      'Full-scope building and civil works governed by Inspection & Test Plans (ITP), strict hold points, and traceable QA/QC documentation.',
    imageSrc: ASSETS.foundation,
    imageAlt: 'Foundation drawing',
    imageDataPic: 'Foundation',
    theme: 'light',
    features: [
      'Excavation & Structural Foundations',
      'Reinforcement, Formwork & Concrete',
      'Masonry / Blockwork with Full Line & Plumb',
      'Roads, Pavements & Crossfall Drainage',
      'Utilities & Pre-Backfill Inspection Hold Points',
    ],
    qaQcNote:
      'No concealed work proceeds without written release at designated ITP Hold Points.',
    actionLabel: 'View Execution Standards',
    actionType: 'modal',
    modalKey: 'construction',
  },
];

export const DIVISION_DETAILS: Record<ModalDivisionKey, DivisionDetail> = {
  earthworks: {
    badge: 'DIVISION 1 • NDI-YY-EAR',
    title: 'Earthworks Operating Sequence',
    subtitle: 'Site preparation and earthmoving controlled by benchmark survey.',
    items: [
      '3.1 Site Inspection & Topographical Survey (confirm datum, benchmarks & utility clearances).',
      '3.2 Land Clearing, Topsoil Stripping (stockpiled separately) & Land Scraping.',
      '3.3 Excavation & Cut-and-Fill placed in approved lifts with material segregation.',
      '3.4 Rough & Fine Grading to designed falls and crossfalls (no universal slope).',
      '3.5 Compaction Control with moisture conditioning and density verification before next lift.',
      '3.6 Drainage & Erosion Control inspected before backfilling.',
      'Rock Blasting Safety: Carried out strictly by PESO-licensed contractors and shot-firer under Explosives Act, 1884.',
    ],
  },
  construction: {
    badge: 'DIVISION 3 • NDI-YY-CON',
    title: 'Construction Execution & ITP Standards',
    subtitle: 'Building and civil works built strictly to approved drawings.',
    items: [
      'Excavation & Foundation: Set-out width, depth, founding level & engineer release.',
      'Reinforcement: Bar grade, diameter, spacing, laps, anchorage & cover blocks.',
      'Formwork: Line, level, plumb, tight joints, bracing & pre-pour release.',
      'Concrete: Approved mix/source, delivery tickets, placement, compaction & curing records.',
      'Masonry / Blockwork: Staggered bond, full joints, line, level & plumb.',
      'Roads & Pavements: Compacted subgrade, sub-base, base & surface course released layer by layer.',
      'Drainage & Utilities: Alignment, invert levels, bedding, warning tape & inspection before backfill.',
    ],
  },
};
