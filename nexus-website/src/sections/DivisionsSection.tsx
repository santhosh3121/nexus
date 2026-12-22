import { SectionHeader } from '../components/common/SectionHeader';
import { DivisionCard } from '../components/divisions/DivisionCard';
import { DIVISIONS } from '../data/divisions';
import type { ModalDivisionKey } from '../types';

interface DivisionsSectionProps {
  onOpenModal: (key: ModalDivisionKey) => void;
}

export function DivisionsSection({ onOpenModal }: DivisionsSectionProps) {
  return (
    <section id="divisions" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Integrated Capabilities"
          title="Three Divisions. One Standard."
          description="Every project is tracked independently by division with clear job references, engineer-approved specifications, and complete documentation."
        />

        {/* Apple-Style Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <DivisionCard
              key={division.id}
              division={division}
              onOpenModal={onOpenModal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
