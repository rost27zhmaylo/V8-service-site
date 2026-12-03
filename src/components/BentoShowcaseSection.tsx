import { Camera, FileCheck2 } from 'lucide-react';
import { IMAGES } from '../data/workshopData';
import { SafeImage } from './SafeImage';

export function BentoShowcaseSection() {
  return (
    <section
      id="standards"
      aria-label="Стандарти прозорості V8 Service"
      className="border-b border-white/10 bg-[#0B0D0F] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-[#9AA2AE]">Стандарти обслуговування</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl">
            Прозорість на кожному етапі ремонту
          </h2>
        </div>

        {/* Asymmetric Dark / White / Accent Bento Mosaic */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Accent color card with icon */}
          <div className="flex flex-col justify-between rounded-lg bg-[#C85311] p-7 text-white sm:p-8 lg:col-span-5 lg:min-h-[340px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-white/25 bg-black/15">
              <FileCheck2 className="h-6 w-6 text-white" aria-hidden="true" />
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
                «Чесний акт діагностики — ви точно знаєте, що і навіщо ремонтується»
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/90">
                Розділяємо рекомендації на термінові та планові. Жодних робіт без вашого
                попереднього погодження кошторису.
              </p>
            </div>
          </div>

          {/* Card 2: Dark photograph of Range Rover luxury interior */}
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#13151A] min-h-[260px] lg:col-span-7 lg:min-h-[340px]">
            <SafeImage
              src={IMAGES.rrInteriorDark}
              alt="Темний шкіряний салон сучасного Range Rover"
              fallbackTitle="Салон Range Rover"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card 3: Wide dramatic Range Rover photograph */}
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#13151A] min-h-[260px] lg:col-span-7 lg:min-h-[360px]">
            <SafeImage
              src={IMAGES.rrWideEditorial}
              alt="Широкий ефектний ракурс чорного Range Rover біля архітектурної будівлі"
              fallbackTitle="Range Rover Autobiography"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card 4: High-contrast crisp white card with icon */}
          <div className="flex flex-col justify-between rounded-lg bg-[#F5F5F3] p-7 text-[#0B0D0F] sm:p-8 lg:col-span-5 lg:min-h-[360px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#0B0D0F]/15 bg-white">
              <Camera className="h-6 w-6 text-[#0B0D0F]" aria-hidden="true" />
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#0B0D0F] sm:text-3xl">
                «Фото- та відеофіксація прихованих несправностей під час ремонту»
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#434A54]">
                Надсилаємо у Telegram або Viber реальні фото зношених вузлів, показань
                приладів та нових оригінальних деталей перед встановленням.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
