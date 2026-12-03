import { IMAGES, WORKSHOP_CONTACTS } from '../data/workshopData';

export function Footer() {
  return (
    <footer className="bg-[#0B0D0F] py-12 text-[#F4F5F7]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          {/* Official logo + V8 SERVICE wordmark */}
          <div className="flex items-center gap-3">
            <img
              src={IMAGES.brandLogo}
              alt="Логотип V8 Service"
              referrerPolicy="no-referrer"
              className="h-11 w-11 object-contain mix-blend-screen"
            />
            <div>
              <a
                href="#top"
                className="font-display text-xl font-bold tracking-tight text-[#F4F5F7] transition-colors hover:text-[#E5621A]"
              >
                {WORKSHOP_CONTACTS.brandName}
              </a>
              <p className="mt-0.5 text-xs text-[#8A93A2]">
                {WORKSHOP_CONTACTS.founded} · {WORKSHOP_CONTACTS.address}
              </p>
            </div>
          </div>

          {/* Quick links */}
          <nav
            aria-label="Швидкі посилання у підвалі"
            className="flex flex-wrap items-center gap-6 text-sm text-[#A5AEBC]"
          >
            <a
              href="#models"
              className="transition-colors hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              Моделі
            </a>
            <a
              href="#diagnostics"
              className="transition-colors hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              Діагностика
            </a>
            <a
              href="#standards"
              className="transition-colors hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              Стандарти
            </a>
            <a
              href="#catalog"
              className="transition-colors hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              Послуги
            </a>
            <a
              href="#booking"
              className="transition-colors hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
            >
              Запис
            </a>
          </nav>
        </div>

        {/* Bottom row: Contacts & copyright */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#8A93A2] sm:flex-row sm:items-center">
          <p>© 2026 V8 Service. Всі права захищено.</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={WORKSHOP_CONTACTS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F5F7]"
            >
              {WORKSHOP_CONTACTS.address}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={WORKSHOP_CONTACTS.phoneHref}
              className="font-mono tabular-nums text-[#D5DAE2] transition-colors hover:text-[#E5621A]"
            >
              {WORKSHOP_CONTACTS.phoneShort}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
