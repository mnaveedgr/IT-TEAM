import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {type CopyContent, type Locale} from '../content/copy';
import {Logo} from './Logo';

interface HeaderProps {
  copy: CopyContent;
  locale: Locale;
  onToggleLocale: () => void;
  onOpenBooking: (presetTopic?: string) => void;
}

export function Header({copy, locale, onToggleLocale, onOpenBooking}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {href: '#services', label: copy.nav.services},
    {href: '#pricing', label: copy.nav.pricing},
    {href: '#about', label: copy.nav.about},
    {href: '#contact', label: copy.nav.contact},
  ];

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#DCE4EC]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-[#2D5F94]"
          aria-label={copy.brandName}
        >
          <Logo />
        </a>

        {/* Zone 2: Concise single-line navigation links + language switch */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[0.9375rem] font-medium text-[#435669]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#132234] transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-[#558BC3]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.nav.langSwitchAria}
            className="whitespace-nowrap shrink-0 text-[#2D5F94] font-semibold hover:text-[#132234] transition-colors duration-150 py-1 border-b-2 border-transparent hover:border-[#558BC3] cursor-pointer"
          >
            {copy.nav.langSwitch}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="whitespace-nowrap shrink-0 inline-flex items-center justify-center h-[42px] px-5 rounded-lg bg-[#CA2128] hover:bg-[#A9191F] text-white text-[0.9rem] font-semibold transition-colors duration-150 cursor-pointer"
          >
            {copy.nav.bookCall}
          </button>
        </div>

        {/* Mobile menu control */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={copy.nav.langSwitchAria}
            className="whitespace-nowrap shrink-0 h-10 px-2.5 text-sm font-semibold text-[#2D5F94] hover:text-[#132234] cursor-pointer"
          >
            {locale === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE4EC] text-[#132234] hover:bg-[#EEF2F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#DCE4EC] px-5 py-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="py-3 text-base font-medium text-[#132234] border-b border-[#EEF2F6] hover:text-[#2D5F94]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="mt-5 w-full h-12 rounded-lg bg-[#CA2128] hover:bg-[#A9191F] text-white text-[0.9375rem] font-semibold transition-colors cursor-pointer"
          >
            {copy.nav.bookCall}
          </button>
        </div>
      )}
    </header>
  );
}
