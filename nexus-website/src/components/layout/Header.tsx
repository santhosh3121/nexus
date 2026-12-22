import { useCallback, useState } from 'react';
import { ASSETS } from '../../assets';
import { COMPANY_INFO } from '../../data/company';
import { NAV_ITEMS } from '../../data/navigation';
import { HamburgerIcon } from '../common/Icons';
import { MobileNavDrawer } from './MobileNavDrawer';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <header className="glass-nav fixed top-0 left-0 right-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo Mark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <img
            src={ASSETS.nexusMark}
            alt={COMPANY_INFO.name}
            className="h-11 w-auto transition-transform group-hover:scale-110"
          />
          <span className="text-xs font-bold tracking-wide text-white sm:text-sm">
            {COMPANY_INFO.shortName}{' '}
            <span className="text-[#D4AF37]">{COMPANY_INFO.subName}</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-[#F5D77F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-gold hidden rounded-full px-5 py-2 text-xs font-semibold tracking-wide sm:inline-flex"
          >
            Get a Quote
          </a>
          <button
            id="mobileMenuBtn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={toggleMobileMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10 md:hidden"
          >
            <HamburgerIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        items={NAV_ITEMS}
        onNavigate={closeMobileMenu}
      />
    </header>
  );
}
