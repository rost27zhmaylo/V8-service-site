import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES, WORKSHOP_CONTACTS } from '../data/workshopData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#models', label: 'Моделі' },
  { href: '#diagnostics', label: 'Діагностика' },
  { href: '#catalog', label: 'Послуги' },
  { href: '#booking', label: 'Контакти' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D0F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Brand mark with official V8 SERVICE emblem */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#F4F5F7] transition-colors duration-150 hover:text-[#D4550F] whitespace-nowrap shrink-0"
        >
          <img
            src={IMAGES.brandLogo}
            alt="Логотип V8 Service"
            referrerPolicy="no-referrer"
            className="h-9 w-9 object-contain mix-blend-screen"
          />
          <span>{WORKSHOP_CONTACTS.brandName}</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Основна навігація" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#B8C0CC] transition-colors duration-150 hover:text-[#F4F5F7] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D4550F] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#D4550F] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E5621A] active:bg-[#B8470B] cursor-pointer whitespace-nowrap shrink-0"
          >
            Записатись
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F4F5F7] transition-colors duration-150 hover:border-white/30 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#111317] px-6 py-5 md:hidden">
          <nav aria-label="Мобільна навігація" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#D5DAE2] transition-colors hover:text-[#F4F5F7]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileBook}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D4550F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E5621A] cursor-pointer"
            >
              Записатись на сервіс
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
