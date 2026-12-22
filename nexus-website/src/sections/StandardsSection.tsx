import { PreStartBadge } from '../components/standards/PreStartBadge';
import { StepCard } from '../components/standards/StepCard';
import { JOB_CONTROL_STEPS } from '../data/standards';

export function StandardsSection() {
  return (
    <section id="standards" className="bg-[#0B0D10] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#F5D77F] uppercase">
              Operations Standard
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              12-Step Job Control Procedure
            </h2>
            <p className="mt-4 text-base text-slate-300">
              One clear sequence applied across Earthworks, Material Supply, and
              Construction&mdash;from initial enquiry to signed close-out.
            </p>
          </div>

          <PreStartBadge />
        </div>

        {/* 12-Step Timeline Grid */}
        <div
          id="twelveStepGrid"
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {JOB_CONTROL_STEPS.map((step) => (
            <StepCard key={step.num} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
