import { useEffect } from 'react';
import { DIVISION_DETAILS } from '../../data/divisions';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import type { ModalDivisionKey } from '../../types';
import { CloseIcon } from '../common/Icons';

interface DivisionModalProps {
  divisionKey: ModalDivisionKey | null;
  onClose: () => void;
}

export function DivisionModal({ divisionKey, onClose }: DivisionModalProps) {
  const isOpen = divisionKey !== null;
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!divisionKey) return null;

  const data = DIVISION_DETAILS[divisionKey];

  return (
    <div
      id="divisionModal"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4AF37]/30 bg-[#0B0D10] p-6 text-white shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div id="modalContent">
          <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#12151A] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5D77F]">
            {data.badge}
          </span>
          <h3
            id="modalTitle"
            className="mt-4 text-2xl font-bold text-white sm:text-3xl"
          >
            {data.title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-300">{data.subtitle}</p>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-200">
            {data.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl bg-white/5 p-3.5"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D4AF37]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={onClose}
              className="btn-gold rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Request Quote for this Division
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
