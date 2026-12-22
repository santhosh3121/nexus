export type DivisionKey = 'earthworks' | 'material-supply' | 'construction';

export type ModalDivisionKey = 'earthworks' | 'construction';

export interface DivisionCardData {
  id: DivisionKey;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageDataPic: string;
  theme: 'light' | 'dark';
  features: string[];
  fleetAndPlant?: string[];
  supplySteps?: { label: string; highlight?: boolean }[];
  qaQcNote?: string;
  actionLabel: string;
  actionType: 'modal' | 'link';
  modalKey?: ModalDivisionKey;
  href?: string;
}

export interface DivisionDetail {
  badge: string;
  title: string;
  subtitle: string;
  items: string[];
}
