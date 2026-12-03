import { useState } from 'react';
import { DIAGNOSTIC_SPECS, IMAGES } from '../data/workshopData';
import { SafeImage } from './SafeImage';

type VisualFocus = 'headlight' | 'engine';

export function DiagnosticsSection() {
  const [visualFocus, setVisualFocus] = useState<VisualFocus>('headlight');

  return (
    <section
      id="diagnostics"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0D0F] py-20 text-[#F4F5F7] lg:py-28"
    >
      {/* Subtle full-width background typography requested in brief (opacity 5%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[clamp(4.5rem,17vw,15rem)] font-bold leading-none tracking-[0.06em] text-white opacity-[0.05]">
          DIAGNOSTICS
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Heading + technical specification table */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#9AA2AE]">Технології та обладнання</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-5xl">
                ДИЛЕРСЬКИЙ РІВЕНЬ ДІАГНОСТИКИ
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A5AEBC]">
                Поєднуємо оригінальні програмні комплекси з фізичними вимірами сигналів.
                Знаходимо плаваючі збої, які звичайні мультимарочні сканери не бачать.
              </p>
            </div>

            {/* Structured specification table */}
            <dl className="mt-10 divide-y divide-white/12 border-y border-white/12">
              {DIAGNOSTIC_SPECS.map((spec) => (
                <div
                  key={spec.index}
                  className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs tabular-nums text-[#D4550F]">
                      {spec.index}
                    </span>
                    <span className="text-base font-semibold text-[#F4F5F7]">
                      {spec.name}
                    </span>
                  </dt>
                  <dd className="pl-7 text-sm leading-relaxed text-[#B4BCC8] sm:col-span-7 sm:pl-0">
                    {spec.details}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Atmospheric dark close-up visual */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-lg border border-white/12 bg-[#111317]">
              <SafeImage
                src={
                  visualFocus === 'headlight'
                    ? IMAGES.rrHeadlightMacro
                    : IMAGES.v8EngineMacro
                }
                alt={
                  visualFocus === 'headlight'
                    ? 'Крупний план матричної фари та решітки радіатора Range Rover у темній студії'
                    : 'Точна динамометрична збірка блоку двигуна V8 у моторному цеху V8 Service'
                }
                fallbackTitle="Діагностика Range Rover та V8"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Clean interactive focal switcher */}
            <div
              role="group"
              aria-label="Перемикання фото діагностики"
              className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-[#12151A] p-1"
            >
              <button
                type="button"
                onClick={() => setVisualFocus('headlight')}
                aria-pressed={visualFocus === 'headlight'}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap truncate ${
                  visualFocus === 'headlight'
                    ? 'bg-[#D4550F] text-white'
                    : 'text-[#A5AEBC] hover:text-[#F4F5F7]'
                }`}
              >
                Range Rover · Оптика
              </button>
              <button
                type="button"
                onClick={() => setVisualFocus('engine')}
                aria-pressed={visualFocus === 'engine'}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap truncate ${
                  visualFocus === 'engine'
                    ? 'bg-[#D4550F] text-white'
                    : 'text-[#A5AEBC] hover:text-[#F4F5F7]'
                }`}
              >
                Двигун V8 · Моторика
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
