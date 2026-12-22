import type { MaterialOrderTotals } from '../../types';
import { formatNumber } from '../../utils/format';
import { ArrowDownIcon } from '../common/Icons';

interface OrderSummaryPanelProps {
  totals: MaterialOrderTotals;
  onSendOrder: () => void;
  onClearSelection: () => void;
}

export function OrderSummaryPanel({
  totals,
  onSendOrder,
  onClearSelection,
}: OrderSummaryPanelProps) {
  const { selectedItems, selectedCount, totalTons, subtotal } = totals;
  const hasSelection = selectedCount > 0;

  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 rounded-3xl border border-slate-200 bg-[#0B0D10] p-6 text-white shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h3 className="text-lg font-bold">Order Summary</h3>
            <p className="text-xs text-slate-400">Live material estimate</p>
          </div>
          <span
            id="summaryCountBadge"
            className="rounded-full bg-[#D4AF37]/20 px-3 py-1 text-xs font-semibold text-[#F5D77F]"
          >
            {selectedCount} Selected
          </span>
        </div>

        {/* Selected Items List */}
        <div
          id="summaryItemsList"
          className="mt-5 max-h-64 space-y-3 overflow-y-auto pr-1"
        >
          {!hasSelection ? (
            <div className="rounded-2xl border border-dashed border-white/15 py-8 text-center text-sm text-slate-400">
              Select any material on the left to build your quote.
            </div>
          ) : (
            selectedItems.map((item) => {
              const lineTotal = item.rate * item.qty;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{item.name}</div>
                    <div className="text-slate-400">
                      {item.qty} tons &times; {formatNumber(item.rate)}
                    </div>
                  </div>
                  <div className="font-bold text-[#F5D77F]">
                    {formatNumber(lineTotal)}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Totals */}
        <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
          <div className="flex items-center justify-between text-slate-300">
            <span>Total Quantity</span>
            <span id="summaryTotalTons" className="font-semibold text-white">
              {hasSelection ? `${formatNumber(totalTons)} tons` : '0 tons'}
            </span>
          </div>
          <div className="flex items-center justify-between text-base">
            <span className="font-medium text-slate-200">
              Estimated Subtotal
            </span>
            <span
              id="summarySubtotal"
              className="text-xl font-bold text-[#F5D77F]"
            >
              {hasSelection ? formatNumber(subtotal) : '0'}
            </span>
          </div>
        </div>

        {/* Primary Action */}
        <button
          id="sendOrderToInquiryBtn"
          type="button"
          onClick={onSendOrder}
          disabled={!hasSelection}
          className="btn-gold mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send Material Order to Inquiry
          <ArrowDownIcon className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onClearSelection}
          className="mt-3 w-full py-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
        >
          Clear Selection
        </button>

        {/* Mandatory Price-List Disclaimer */}
        <p className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
          Displayed figures are reference rates only. Final quotation will
          confirm currency, GST, loading, transport, delivery radius, and
          validity.
        </p>
      </div>
    </aside>
  );
}
