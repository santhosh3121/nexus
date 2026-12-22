import type { FormEvent, RefObject } from 'react';
import { CompanyInfoCard } from '../components/contact/CompanyInfoCard';
import { InquiryForm } from '../components/contact/InquiryForm';
import { COMPANY_INFO } from '../data/company';
import type { InquiryFormData, PreparedInquiry } from '../types';

interface ContactSectionProps {
  formData: InquiryFormData;
  errorMessage: string | null;
  preparedInquiry: PreparedInquiry | null;
  copied: boolean;
  fullNameInputRef: RefObject<HTMLInputElement>;
  onFieldChange: <K extends keyof InquiryFormData>(
    field: K,
    value: InquiryFormData[K]
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCopy: () => void;
}

export function ContactSection({
  formData,
  errorMessage,
  preparedInquiry,
  copied,
  fullNameInputRef,
  onFieldChange,
  onSubmit,
  onCopy,
}: ContactSectionProps) {
  return (
    <section id="contact" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Official Company Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#9E7C1E] uppercase">
              Direct Inquiry
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B0D10] sm:text-4xl">
              Let&rsquo;s build something enduring.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Submit your site requirements, material quantities, or project
              drawings. Every detail is routed directly to our official desk at{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-[#0B0D10] underline decoration-[#D4AF37] underline-offset-4"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>

            <CompanyInfoCard />
          </div>

          {/* Right: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <InquiryForm
              formData={formData}
              errorMessage={errorMessage}
              preparedInquiry={preparedInquiry}
              copied={copied}
              fullNameInputRef={fullNameInputRef}
              onFieldChange={onFieldChange}
              onSubmit={onSubmit}
              onCopy={onCopy}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
