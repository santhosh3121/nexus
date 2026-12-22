export type MaterialName =
  | '20 MM VSI'
  | '6 MM'
  | 'Dust'
  | 'Air Wash'
  | 'M-Sand'
  | 'P-Sand';

export interface MaterialItem {
  id: string;
  name: MaterialName;
  category: string;
  rate: number;
  unit: string;
  note: string;
  selected: boolean;
  qty: number;
}

export interface MaterialOrderTotals {
  selectedItems: MaterialItem[];
  selectedCount: number;
  totalTons: number;
  subtotal: number;
}
