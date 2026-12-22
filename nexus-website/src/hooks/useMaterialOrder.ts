import { useCallback, useMemo, useState } from 'react';
import { INITIAL_MATERIALS } from '../data/materials';
import { buildMaterialSummaryText } from '../services/inquiryService';
import type { MaterialItem, MaterialOrderTotals } from '../types';

export function useMaterialOrder() {
  const [materials, setMaterials] = useState<MaterialItem[]>(() =>
    INITIAL_MATERIALS.map((item) => ({ ...item }))
  );

  const toggleMaterial = useCallback((id: string) => {
    setMaterials((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  }, []);

  const adjustQty = useCallback((id: string, delta: number) => {
    setMaterials((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: Math.max(1, Number(item.qty) + delta),
              selected: true,
            }
          : item
      )
    );
  }, []);

  const setQty = useCallback((id: string, rawValue: string) => {
    const parsed = parseInt(rawValue, 10);
    const qty = Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
    setMaterials((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty, selected: true } : item
      )
    );
  }, []);

  const clearSelection = useCallback(() => {
    setMaterials(INITIAL_MATERIALS.map((item) => ({ ...item })));
  }, []);

  const totals = useMemo<MaterialOrderTotals>(() => {
    const selectedItems = materials.filter((item) => item.selected);
    const totalTons = selectedItems.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = selectedItems.reduce(
      (sum, item) => sum + item.rate * item.qty,
      0
    );
    return {
      selectedItems,
      selectedCount: selectedItems.length,
      totalTons,
      subtotal,
    };
  }, [materials]);

  const getOrderSummaryText = useCallback(
    () => buildMaterialSummaryText(totals.selectedItems),
    [totals.selectedItems]
  );

  return {
    materials,
    totals,
    toggleMaterial,
    adjustQty,
    setQty,
    clearSelection,
    getOrderSummaryText,
  };
}
