import type { NavItem } from '../../types';

interface MobileNavDrawerProps {
  isOpen: boolean;
  items: NavItem[];
  onNavigate: () => void;
}

export function MobileNavDrawer({
  isOpen,
  items,
  onNavigate,
}: MobileNavDrawerProps) {
  return (
    <div
      id="mobileMenu"
      className={`${isOpen ? '' : 'hidden'} border-t border-white/10 bg-[#0B0D10]/95 px-4 pb-5 pt-3 md:hidden`}
    >
      <div className="flex flex-col space-y-2">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="mobile-nav-link rounded-lg px-3 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={onNavigate}
          className="mobile-nav-link btn-gold mt-2 rounded-full px-5 py-3 text-center text-sm font-semibold"
        >
          Get a Quote
        </a>
      </div>
    </div>
  );
}
