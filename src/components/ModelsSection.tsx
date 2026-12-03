import { ArrowUpRight } from 'lucide-react';
import { SPECIALIZATION_MODELS, SpecializationModel } from '../data/workshopData';
import { SafeImage } from './SafeImage';

interface ModelsSectionProps {
  onSelectModel: (model: SpecializationModel) => void;
}

export function ModelsSection({ onSelectModel }: ModelsSectionProps) {
  return (
    <section
      id="models"
      className="border-b border-[#0B0D0F]/10 bg-[#F5F5F3] py-20 text-[#0B0D0F] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Left-aligned editorial heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#5A6270]">Моделі та спеціалізація</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0D0F] sm:text-5xl">
            СТВОРЕНІ ДЛЯ ПРЕМІУМУ
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#434A54]">
            Ми спеціалізуємося на технічно складних британських та німецьких автомобілях,
            де критична точність діагностики, знання заводських бюлетенів і дотримання
            регламентних допусків.
          </p>
        </div>

        {/* 3 dark architectural cards in a row */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPECIALIZATION_MODELS.map((model, index) => (
            <article
              key={model.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg bg-[#0B0D0F] text-[#F4F5F7] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10">
                  <SafeImage
                    src={model.image}
                    alt={model.imageAlt}
                    fallbackTitle={model.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  <div className="font-mono text-xs tabular-nums text-[#D4550F]">
                    0{index + 1}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F5F7]">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B2BAC6]">
                    {model.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onSelectModel(model)}
                  className="inline-flex min-h-[40px] w-full items-center justify-between text-xs font-semibold text-[#E2E6EC] transition-colors duration-150 hover:text-[#E5621A] cursor-pointer whitespace-nowrap"
                >
                  <span>Записати авто на сервіс</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
