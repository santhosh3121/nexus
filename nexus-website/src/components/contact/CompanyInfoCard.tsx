import { COMPANY_INFO } from '../../data/company';

export function CompanyInfoCard() {
  return (
    <div className="mt-8 space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7">
      <div>
        <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Company
        </div>
        <div className="mt-1 text-base font-bold text-[#0B0D10]">
          {COMPANY_INFO.name}
        </div>
      </div>
      <div className="border-t border-slate-100 pt-4">
        <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Owner / Legal Name
        </div>
        <div className="mt-1 text-sm font-medium text-slate-800">
          {COMPANY_INFO.owner}
        </div>
      </div>
      <div className="border-t border-slate-100 pt-4">
        <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Registered Office
        </div>
        <div className="mt-1 text-sm leading-relaxed text-slate-700">
          {COMPANY_INFO.addressLines[0]}
          <br />
          {COMPANY_INFO.addressLines[1]}
          <br />
          {COMPANY_INFO.addressLines[2]}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            GSTIN
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-[#0B0D10]">
            {COMPANY_INFO.gstin}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Inquiry Email
          </div>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="mt-1 inline-block text-sm font-semibold text-[#9E7C1E] hover:underline"
          >
            {COMPANY_INFO.email}
          </a>
        </div>
      </div>
    </div>
  );
}
