import { InfoIcon } from '../components/common/Icons';
import { MaterialCard } from '../components/materials/MaterialCard';
import { OrderSummaryPanel } from '../components/materials/OrderSummaryPanel';
import type { MaterialItem, MaterialOrderTotals } from '../types';

interface MaterialsSectionProps {
  materials: MaterialItem[];
  totals: MaterialOrderTotals;
  onToggleMaterial: (id: string) => void;
  onAdjustQty: (id: string, delta: number) => void;
  onSetQty: (id: string, value: string) => void;
  onSendOrder: () => void;
  onClearSelection: () => void;
}

export function MaterialsSection({
  materials,
  totals,
  onToggleMaterial,
  onAdjustQty,
  onSetQty,
  onSendOrder,
  onClearSelection,
}: MaterialsSectionProps) {
  return (
    <section id="materials" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#9E7C1E] uppercase">
              Division 2 Configurator
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0D10] sm:text-5xl">
              Select Materials &amp; Quantity
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Choose the aggregates or sands you need, set quantities in metric
              tons, and send your live itemized list straight to our inquiry
              desk.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-slate-600">
            <InfoIcon className="h-4 w-4 text-[#9E7C1E]" />
            Weighbridge-verified tonnage
          </div>
        </div>

        {/* Calculator Grid + Sticky Summary Panel */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            id="materialGrid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            {materials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                onToggle={onToggleMaterial}
                onAdjustQty={onAdjustQty}
                onSetQty={onSetQty}
              />
            ))}
          </div>

          <OrderSummaryPanel
            totals={totals}
            onSendOrder={onSendOrder}
            onClearSelection={onClearSelection}
          />
        </div>
      </div>
    </section>
  );
}
