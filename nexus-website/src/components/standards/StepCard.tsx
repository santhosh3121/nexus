import type { JobControlStep } from '../../types';

interface StepCardProps {
  step: JobControlStep;
}

export function StepCard({ step }: StepCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#12151A] p-5 transition hover:border-[#D4AF37]/45">
      <div className="font-mono text-xs font-bold text-[#F5D77F]">
        {step.num}
      </div>
      <h3 className="mt-2 text-sm font-bold text-white">{step.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-400">{step.desc}</p>
    </div>
  );
}
