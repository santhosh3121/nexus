import { COMPANY_INFO } from '../../data/company';
import { CheckIcon } from '../common/Icons';

interface ConfirmationBannerProps {
  mailtoUrl: string;
  copied: boolean;
  onCopy: () => void;
}

export function ConfirmationBanner({
  mailtoUrl,
  copied,
  onCopy,
}: ConfirmationBannerProps) {
  return (
    <div
      id="confirmationBanner"
      className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#0B0D10] p-6 text-white"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#F5D77F]">
          <CheckIcon className="h-5 w-5" strokeWidth={2.2} />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-[#F5D77F]">
            Inquiry Ready for {COMPANY_INFO.email}
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Your email client has been triggered with your formatted inquiry. If
            it didn&rsquo;t open automatically, use the fallback buttons below
            so no details are lost.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              id="copyInquiryBtn"
              onClick={onCopy}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0D10] transition hover:bg-[#F5D77F]"
            >
              {copied ? 'Copied!' : 'Copy Inquiry Details'}
            </button>
            <a
              id="fallbackMailtoLink"
              href={mailtoUrl}
              className="rounded-full border border-[#D4AF37]/50 px-4 py-2 text-xs font-semibold text-[#F5D77F] transition hover:bg-[#D4AF37]/15"
            >
              Open Email App
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
