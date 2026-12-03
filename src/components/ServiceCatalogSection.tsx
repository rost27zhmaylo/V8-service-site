import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CatalogCategoryId,
  CatalogWorkItem,
  SERVICE_CATALOG,
} from '../data/workshopData';

interface ServiceCatalogSectionProps {
  onSelectService: (serviceTitle: string, categoryLabel: string) => void;
}

export function ServiceCatalogSection({ onSelectService }: ServiceCatalogSectionProps) {
  const [activeTabId, setActiveTabId] = useState<CatalogCategoryId>('diagnostics');

  const activeCategory =
    SERVICE_CATALOG.find((cat) => cat.id === activeTabId) ?? SERVICE_CATALOG[0];

  const handleBookItem = (item: CatalogWorkItem) => {
    onSelectService(item.title, activeCategory.label);
  };

  return (
    <section
      id="catalog"
      className="border-b border-white/10 bg-[#101216] py-20 text-[#F4F5F7] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#9AA2AE]">Каталог робіт</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-5xl">
            ПОСЛУГИ ТА РЕГЛАМЕНТНІ РОБОТИ
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A5AEBC]">
            Оберіть напрямок, щоб переглянути перелік робіт. Натискання на кнопку одразу
            додасть потрібну послугу у форму запису.
          </p>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Категорії послуг V8 Service"
          className="mt-10 flex flex-wrap gap-2 border-b border-white/12 pb-4"
        >
          {SERVICE_CATALOG.map((category) => {
            const isActive = category.id === activeTabId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveTabId(category.id)}
                className={`min-h-[42px] rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#D4550F] text-white'
                    : 'border border-white/12 bg-[#15181E] text-[#B8C0CC] hover:border-white/25 hover:text-[#F4F5F7]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active category panel */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          className="mt-8"
        >
          <p className="max-w-3xl text-sm leading-relaxed text-[#B2BAC6]">
            {activeCategory.summary}
          </p>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {activeCategory.items.map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-6 py-6 md:flex-row md:items-center"
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA2AE]">
                    <span className="font-mono tabular-nums text-[#D4550F]">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[#D5DAE2]">
                      {item.priceFrom}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">Час: {item.duration}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-[#F4F5F7]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#A5AEBC]">
                    {item.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleBookItem(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-5 py-2.5 text-xs font-semibold text-[#F4F5F7] transition-colors duration-150 hover:border-[#D4550F] hover:bg-[#D4550F] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Дізнатись вартість / Записатись</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
