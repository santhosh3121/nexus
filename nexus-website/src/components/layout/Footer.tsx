import { ASSETS } from '../../assets';
import { COMPANY_INFO } from '../../data/company';
import { FOOTER_LINKS } from '../../data/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0D10] py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <img
              src={ASSETS.nexusLogo}
              alt={COMPANY_INFO.name}
              className="w-56"
            />
            <div className="mt-3 text-xs text-slate-400">
              {COMPANY_INFO.footerLocation} &nbsp;&bull;&nbsp; GSTIN:{' '}
              <span className="font-mono text-slate-300">
                {COMPANY_INFO.gstin}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-medium">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-[#F5D77F]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="transition hover:text-[#F5D77F]"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-500">
          &copy; {currentYear} {COMPANY_INFO.name} ({COMPANY_INFO.legalOwner}).
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
