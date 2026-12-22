import { memo, useEffect, useState } from 'react';
import { ASSETS } from '../../assets';
import type { MaterialItem } from '../../types';
import { formatNumber } from '../../utils/format';
import { CheckIcon } from '../common/Icons';
import { PhotoImage } from '../common/PhotoImage';

interface MaterialCardProps {
  material: MaterialItem;
  onToggle: (id: string) => void;
  onAdjustQty: (id: string, delta: number) => void;
  onSetQty: (id: string, value: string) => void;
}

export const MaterialCard = memo(function MaterialCard({
  material,
  onToggle,
  onAdjustQty,
  onSetQty,
}: MaterialCardProps) {
  const [draftQty, setDraftQty] = useState<string>(String(material.qty));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setDraftQty(String(material.qty));
    }
  }, [material.qty, isFocused]);

  const lineTotal = material.selected ? material.rate * material.qty : 0;

  return (
    <div
      className={`material-card rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 ${
        material.selected ? 'selected' : ''
      }`}
    >
      <div className="zoom mb-4 overflow-hidden rounded-2xl bg-[#0b0b0d]">
        <PhotoImage
          src={ASSETS.materials[material.name]}
          dataPic={material.name}
          alt={material.name}
          className="h-28 w-full object-contain"
        />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
            {material.category}
          </span>
          <h3 className="mt-2 text-xl font-bold text-[#0B0D10]">
            {material.name}
          </h3>
          <p className="mt-0.5 text-sm font-semibold text-[#9E7C1E]">
            {formatNumber(material.rate)}{' '}
            <span className="font-normal text-slate-500">
              per {material.unit}
            </span>
          </p>
        </div>
        <label className="relative inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={material.selected}
            onChange={() => onToggle(material.id)}
          />
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition ${
              material.selected
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0D10]'
                : 'border-slate-300 bg-white text-transparent hover:border-[#D4AF37]'
            }`}
          >
            <CheckIcon className="h-4 w-4" strokeWidth={3} />
          </span>
        </label>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        {material.note}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center rounded-full border border-slate-200 bg-[#F5F5F7] p-1">
          <button
            type="button"
            onClick={() => onAdjustQty(material.id, -1)}
            aria-label="Decrease tons"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0B0D10] shadow-sm transition hover:bg-[#0B0D10] hover:text-[#F5D77F]"
          >
            &minus;
          </button>
          <input
            type="number"
            min={1}
            step={1}
            value={draftQty}
            onFocus={() => setIsFocused(true)}
            onChange={(event) => {
              const nextValue = event.target.value;
              setDraftQty(nextValue);
              const parsed = parseInt(nextValue, 10);
              if (!Number.isNaN(parsed) && parsed >= 1) {
                onSetQty(material.id, nextValue);
              }
            }}
            onBlur={() => {
              setIsFocused(false);
              onSetQty(material.id, draftQty);
              const parsed = parseInt(draftQty, 10);
              setDraftQty(
                String(Number.isNaN(parsed) || parsed < 1 ? 1 : parsed)
              );
            }}
            aria-label={`${material.name} quantity in tons`}
            className="w-14 bg-transparent text-center text-sm font-semibold text-[#0B0D10] outline-none"
          />
          <button
            type="button"
            onClick={() => onAdjustQty(material.id, 1)}
            aria-label="Increase tons"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0B0D10] shadow-sm transition hover:bg-[#0B0D10] hover:text-[#F5D77F]"
          >
            +
          </button>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
            Line Total
          </div>
          <div
            className={`text-sm font-bold ${
              material.selected ? 'text-[#0B0D10]' : 'text-slate-300'
            }`}
          >
            {material.selected ? formatNumber(lineTotal) : '0'}
          </div>
        </div>
      </div>
    </div>
  );
});
