import type { DivisionCardData, DivisionKey, ModalDivisionKey } from '../../types';
import {
  ConstructionIcon,
  EarthworksIcon,
  MaterialSupplyIcon,
} from '../common/Icons';
import { PhotoImage } from '../common/PhotoImage';

interface DivisionCardProps {
  division: DivisionCardData;
  onOpenModal: (key: ModalDivisionKey) => void;
}

function renderDivisionIcon(id: DivisionKey) {
  switch (id) {
    case 'earthworks':
      return <EarthworksIcon className="h-6 w-6" />;
    case 'material-supply':
      return <MaterialSupplyIcon className="h-6 w-6" />;
    case 'construction':
      return <ConstructionIcon className="h-6 w-6" />;
  }
}

export function DivisionCard({ division, onOpenModal }: DivisionCardProps) {
  const isDark = division.theme === 'dark';

  const articleClasses = isDark
    ? 'bento-card flex flex-col rounded-3xl border border-[#D4AF37]/40 bg-[#0B0D10] p-7 text-white sm:p-8'
    : 'bento-card flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8';

  const badgeClasses = isDark
    ? 'rounded-full border border-[#D4AF37]/40 bg-[#12151A] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#F5D77F]'
    : 'rounded-full bg-[#0B0D10] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#F5D77F]';

  const iconWrapperClasses = isDark
    ? 'flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#F5D77F]'
    : 'flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4AF37]/12 text-[#9E7C1E]';

  const titleClasses = isDark
    ? 'mt-6 text-2xl font-bold text-white'
    : 'mt-6 text-2xl font-bold text-[#0B0D10]';

  const taglineClasses = isDark
    ? 'mt-1 text-sm font-medium text-[#F5D77F]'
    : 'mt-1 text-sm font-medium text-[#9E7C1E]';

  const descClasses = isDark
    ? 'mt-4 text-sm leading-relaxed text-slate-300'
    : 'mt-4 text-sm leading-relaxed text-slate-600';

  const listClasses = isDark
    ? 'mt-6 space-y-2.5 text-sm text-slate-300'
    : 'mt-6 space-y-2.5 text-sm text-slate-700';

  return (
    <article className={articleClasses}>
      <div className="zoom mb-6 overflow-hidden rounded-2xl bg-[#0b0b0d]">
        <PhotoImage
          src={division.imageSrc}
          dataPic={division.imageDataPic}
          alt={division.imageAlt}
          className="h-44 w-full object-contain"
        />
      </div>

      <div className="flex items-center justify-between">
        <span className={badgeClasses}>{division.badge}</span>
        <div className={iconWrapperClasses}>
          {renderDivisionIcon(division.id)}
        </div>
      </div>

      <h3 className={titleClasses}>{division.title}</h3>
      <p className={taglineClasses}>{division.tagline}</p>
      <p className={descClasses}>{division.description}</p>

      {division.supplySteps && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#12151A] p-4">
          <div className="text-[11px] font-semibold tracking-wider text-[#F5D77F] uppercase">
            5-Step Supply Journey
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[11px]">
            {division.supplySteps.map((step) => (
              <div
                key={step.label}
                className={
                  step.highlight
                    ? 'rounded-lg bg-[#D4AF37]/20 px-1 py-2 font-semibold text-[#F5D77F]'
                    : 'rounded-lg bg-white/5 px-1 py-2 font-medium text-white'
                }
              >
                {step.label}
              </div>
            ))}
          </div>
        </div>
      )}

      <ul className={listClasses}>
        {division.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
            {feature}
          </li>
        ))}
      </ul>

      {division.fleetAndPlant && (
        <div className="mt-6 rounded-2xl bg-[#F5F5F7] p-4">
          <div className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Fleet &amp; Plant
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {division.fleetAndPlant.map((item) => (
              <span
                key={item}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {division.qaQcNote && (
        <div className="mt-6 rounded-2xl bg-[#F5F5F7] p-4">
          <div className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            QA/QC Control
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {division.qaQcNote}
          </p>
        </div>
      )}

      {division.actionType === 'link' && division.href ? (
        <a
          href={division.href}
          className="btn-gold mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
        >
          {division.actionLabel}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => division.modalKey && onOpenModal(division.modalKey)}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0B0D10]/15 py-2.5 text-sm font-semibold text-[#0B0D10] transition hover:border-[#D4AF37] hover:bg-[#0B0D10] hover:text-[#F5D77F]"
        >
          {division.actionLabel}
        </button>
      )}
    </article>
  );
}
