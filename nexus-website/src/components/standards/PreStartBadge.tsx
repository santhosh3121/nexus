import { ShieldCheckIcon } from '../common/Icons';

export function PreStartBadge() {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/35 bg-[#12151A] px-5 py-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F5D77F]">
        <ShieldCheckIcon className="h-6 w-6" />
      </div>
      <div>
        <div className="text-sm font-bold text-white">
          8-Point Pre-Start Inspection
        </div>
        <div className="text-xs text-slate-400">
          Mandatory check before any plant or vehicle operates.
        </div>
      </div>
    </div>
  );
}
