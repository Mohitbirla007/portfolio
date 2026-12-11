import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ brandName, onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 h-16 bg-[#F8F9FA]/92 backdrop-blur-md border-b border-zinc-200/90">
      <div className="max-w-[1200px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#09090B] hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-zinc-600 hover:text-[#09090B] border-b border-transparent hover:border-[#09090B] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile nav trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="min-h-10 px-5 py-2 text-sm font-medium text-white bg-[#09090B] rounded-lg hover:bg-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in Touch
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-zinc-200 px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="min-h-11 flex items-center text-base font-medium text-zinc-800 hover:text-[#2563EB] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
