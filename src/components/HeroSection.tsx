import { ArrowRight } from 'lucide-react';
import { HERO_METRICS, IMAGES, WORKSHOP_CONTACTS } from '../data/workshopData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onCatalogClick: () => void;
}

export function HeroSection({ onBookClick, onCatalogClick }: HeroSectionProps) {
  return (
    <section id="top" className="relative border-b border-white/10 bg-[#0B0D0F]">
      <div className="relative flex min-h-[600px] items-center overflow-hidden lg:min-h-[680px]">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.rrWideEditorial}
            alt="Range Rover біля архітектурного павільйону V8 Service"
            fallbackTitle="V8 Service — Профільний сервіс Range Rover"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0D0F]/96 via-[#0B0D0F]/78 to-[#0B0D0F]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F] via-transparent to-[#0B0D0F]/35"
          />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-medium text-[#C8CDD5]">
              <span>{WORKSHOP_CONTACTS.brandName}</span>
              <span aria-hidden="true" className="mx-2 text-[#6F7887]">·</span>
              <span className="font-mono tabular-nums">{WORKSHOP_CONTACTS.founded}</span>
              <span aria-hidden="true" className="mx-2 text-[#6F7887]">·</span>
              <span>{WORKSHOP_CONTACTS.address}</span>
            </p>

            <h1
              className="font-display font-semibold tracking-tight text-[#F4F5F7] leading-[1.06]"
              style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)' }}
            >
              Профільний сервіс Range Rover, Land Rover та преміум-класу
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C4CBD6] sm:text-lg">
              Дилерський рівень діагностики JLR SDD і Pathfinder, ремонт пневмопідвіски,
              складної автоелектрики та двигунів V6/V8. Ви отримуєте чесний акт діагностики
              та фотофіксацію кожного етапу робіт.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#D4550F] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E5621A] active:bg-[#B8470B] cursor-pointer whitespace-nowrap shrink-0"
              >
                Записатись на сервіс
              </button>

              <button
                type="button"
                onClick={onCatalogClick}
                className="inline-flex min-h-[46px] items-center gap-2 text-sm font-semibold text-[#F4F5F7] transition-colors duration-150 hover:text-[#E5621A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Переглянути каталог послуг</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9AA2AE]">
              <span>{WORKSHOP_CONTACTS.hours}</span>
              <span aria-hidden="true">·</span>
              <a
                href={WORKSHOP_CONTACTS.phoneHref}
                className="font-mono tabular-nums text-[#E2E6EC] transition-colors hover:text-[#E5621A]"
              >
                {WORKSHOP_CONTACTS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4-column proof strip directly below hero */}
      <div className="border-t border-white/10 bg-[#101216]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="px-6 py-7">
              <div className="font-mono text-xl font-medium tabular-nums text-[#F4F5F7] sm:text-2xl">
                {metric.value}
              </div>
              <p className="mt-2 text-sm leading-snug text-[#9AA2AE]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
