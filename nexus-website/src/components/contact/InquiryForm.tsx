import type { FormEvent, RefObject } from 'react';
import { COMPANY_INFO } from '../../data/company';
import { DIVISION_OPTIONS } from '../../data/materials';
import type { DivisionOption, InquiryFormData, PreparedInquiry } from '../../types';
import { MailIcon } from '../common/Icons';
import { ConfirmationBanner } from './ConfirmationBanner';

interface InquiryFormProps {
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

export function InquiryForm({
  formData,
  errorMessage,
  preparedInquiry,
  copied,
  fullNameInputRef,
  onFieldChange,
  onSubmit,
  onCopy,
}: InquiryFormProps) {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <form
        id="inquiryForm"
        className="space-y-5"
        noValidate
        onSubmit={onSubmit}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Full Name *
            </label>
            <input
              ref={fullNameInputRef}
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={(event) => onFieldChange('fullName', event.target.value)}
              placeholder="e.g., Arjun Kumar"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(event) => onFieldChange('phone', event.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={(event) => onFieldChange('email', event.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor="location"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Site / Delivery Location *
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              value={formData.location}
              onChange={(event) => onFieldChange('location', event.target.value)}
              placeholder="Hosur / Krishnagiri / Area"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="division"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Division *
          </label>
          <select
            id="division"
            name="division"
            required
            value={formData.division}
            onChange={(event) =>
              onFieldChange('division', event.target.value as DivisionOption)
            }
            className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
          >
            {DIVISION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="materialSummary"
            className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700"
          >
            <span>Selected Materials &amp; Quantity Summary</span>
            <a
              href="#materials"
              className="font-medium text-[#9E7C1E] hover:underline"
            >
              Edit in Calculator
            </a>
          </label>
          <textarea
            id="materialSummary"
            name="materialSummary"
            rows={3}
            value={formData.materialSummary}
            onChange={(event) =>
              onFieldChange('materialSummary', event.target.value)
            }
            placeholder="No materials selected yet. You can pick materials and quantities in the configurator above, or type them here."
            className="w-full rounded-xl border border-slate-200 bg-[#FFFCF3] px-4 py-3 font-mono text-xs leading-relaxed text-slate-800 outline-none transition focus:border-[#D4AF37]"
          />
        </div>

        <div>
          <label
            htmlFor="notes"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Project Details / Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={(event) => onFieldChange('notes', event.target.value)}
            placeholder="Share target schedule, site access notes, drawing status, or unloading requirements..."
            className="w-full rounded-xl border border-slate-200 bg-[#F5F5F7]/60 px-4 py-3 text-sm text-[#0B0D10] outline-none transition focus:border-[#D4AF37] focus:bg-white"
          />
        </div>

        {/* Inline Validation Feedback */}
        {errorMessage && (
          <div
            id="formError"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
          >
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-semibold"
        >
          <MailIcon className="h-4 w-4" />
          Send Inquiry to {COMPANY_INFO.email}
        </button>
      </form>

      {/* Sleek Confirmation Banner (Shown after submit) */}
      {preparedInquiry && (
        <ConfirmationBanner
          mailtoUrl={preparedInquiry.mailtoUrl}
          copied={copied}
          onCopy={onCopy}
        />
      )}
    </div>
  );
}
