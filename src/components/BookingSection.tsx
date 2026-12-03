import { FormEvent, RefObject, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import { BookingRecord, WORKSHOP_CONTACTS } from '../data/workshopData';

interface BookingSectionProps {
  carModel: string;
  onCarModelChange: (value: string) => void;
  serviceRequest: string;
  onServiceRequestChange: (value: string) => void;
  requestInputRef: RefObject<HTMLTextAreaElement | null>;
}

interface FormErrors {
  name?: string;
  phone?: string;
  carModel?: string;
}

const STORAGE_KEY = 'v8_service_kyiv_bookings_v1';

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BookingSection({
  carModel,
  onCarModelChange,
  serviceRequest,
  onServiceRequestChange,
  requestInputRef,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    setSavedBookings(loadSavedBookings());
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Вкажіть ваше ім'я (мінімум 2 символи).";
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = 'Введіть коректний номер телефону (від 10 цифр).';
    }
    if (carModel.trim().length < 2) {
      nextErrors.carModel = 'Вкажіть марку та модель автомобіля.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderNum = Math.floor(100 + Math.random() * 899);
    const record: BookingRecord = {
      id: `V8-${orderNum}`,
      createdAt: new Date().toLocaleDateString('uk-UA'),
      name: name.trim(),
      phone: phone.trim(),
      carModel: carModel.trim(),
      serviceRequest:
        serviceRequest.trim() || 'Консультація майстра та первинна діагностика',
    };

    const nextList = [record, ...savedBookings].slice(0, 4);
    setSavedBookings(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota issues
    }

    setErrors({});
    setSubmittedRecord(record);
    setName('');
    setPhone('');
    onCarModelChange('');
    onServiceRequestChange('');
  };

  const handleDeleteBooking = (id: string) => {
    const nextList = savedBookings.filter((item) => item.id !== id);
    setSavedBookings(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="booking"
      className="border-b border-[#0B0D0F]/10 bg-[#F5F5F3] py-20 text-[#0B0D0F] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Architectural contacts block */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#5A6270]">Контакти та запис</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0D0F] sm:text-5xl">
                ЗАПИШІТЬСЯ НА СЕРВІС
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#434A54]">
                Залиште заявку або зв’яжіться з майстром-приймальником напряму — узгодимо
                зручний час візиту та підготуємо попередній розрахунок.
              </p>
            </div>

            {/* Address + Google Maps button */}
            <div className="space-y-6 border-y border-[#0B0D0F]/12 py-6">
              <div>
                <p className="text-xs font-medium text-[#5A6270]">Адреса техцентру</p>
                <p className="mt-1.5 text-lg font-semibold text-[#0B0D0F]">
                  {WORKSHOP_CONTACTS.address}
                </p>
                <a
                  href={WORKSHOP_CONTACTS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#0B0D0F]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0B0D0F] transition-colors duration-150 hover:border-[#0B0D0F] hover:bg-[#0B0D0F] hover:text-white whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Прокласти маршрут у Google Maps</span>
                </a>
              </div>

              {/* Phone */}
              <div>
                <p className="text-xs font-medium text-[#5A6270]">Телефон приймальні</p>
                <a
                  href={WORKSHOP_CONTACTS.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 font-mono text-2xl font-medium tabular-nums text-[#0B0D0F] transition-colors hover:text-[#D4550F]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#D4550F]" aria-hidden="true" />
                  <span>{WORKSHOP_CONTACTS.phoneDisplay}</span>
                </a>
                <p className="mt-1.5 text-xs text-[#5A6270]">
                  {WORKSHOP_CONTACTS.hours} · {WORKSHOP_CONTACTS.hoursWeekend}
                </p>
              </div>

              {/* Quick Messenger buttons */}
              <div>
                <p className="text-xs font-medium text-[#5A6270]">Швидкий зв’язок у месенджерах</p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  <a
                    href={WORKSHOP_CONTACTS.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0B0D0F]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0D0F] transition-colors duration-150 hover:border-[#0B0D0F] hover:bg-[#0B0D0F] hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>

                  <a
                    href={WORKSHOP_CONTACTS.viberUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0B0D0F]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0D0F] transition-colors duration-150 hover:border-[#0B0D0F] hover:bg-[#0B0D0F] hover:text-white whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Viber</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Saved appointments in localStorage */}
            {savedBookings.length > 0 && (
              <div className="rounded-lg border border-[#0B0D0F]/12 bg-white p-5">
                <p className="text-xs font-semibold text-[#0B0D0F]">
                  Ваші збережені заявки ({savedBookings.length})
                </p>
                <ul className="mt-3 divide-y divide-[#0B0D0F]/10">
                  {savedBookings.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 py-3 text-xs"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[#0B0D0F]">
                          <span className="font-mono font-semibold tabular-nums text-[#D4550F]">
                            {item.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold">{item.carModel}</span>
                        </div>
                        <p className="truncate text-[#5A6270]">{item.serviceRequest}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteBooking(item.id)}
                        aria-label={`Видалити заявку ${item.id}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#5A6270] transition-colors hover:bg-[#0B0D0F]/5 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Minimalist form with crisp bottom-border inputs */}
          <div className="rounded-lg border border-[#0B0D0F]/12 bg-white p-7 sm:p-10 lg:col-span-7">
            {submittedRecord ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Заявку успішно надіслано</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#0B0D0F] sm:text-4xl">
                  Дякуємо, {submittedRecord.name}!
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#434A54]">
                  Номер вашого звернення:{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#D4550F]">
                    {submittedRecord.id}
                  </span>
                  . Майстер-приймальник V8 Service зателефонує на{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#0B0D0F]">
                    {submittedRecord.phone}
                  </span>{' '}
                  найближчим часом, щоб підтвердити дату та час візиту.
                </p>

                <dl className="mt-6 divide-y divide-[#0B0D0F]/10 border-y border-[#0B0D0F]/10 text-sm">
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="text-[#5A6270]">Автомобіль</dt>
                    <dd className="font-semibold text-[#0B0D0F]">
                      {submittedRecord.carModel}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                    <dt className="text-[#5A6270]">Запит або послуга</dt>
                    <dd className="text-[#0B0D0F] sm:max-w-sm sm:text-right">
                      {submittedRecord.serviceRequest}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#0B0D0F] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#0B0D0F] hover:text-white cursor-pointer"
                >
                  Надіслати ще одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B0D0F]">
                    Онлайн-запис у техцентр
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5A6270]">
                    Заповніть коротку форму — ми передзвонимо протягом 15 хвилин у робочий час.
                  </p>
                </div>

                {/* Field 1: Ім'я */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-[#434A54]"
                  >
                    Ім&apos;я *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Олександр"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1 block min-h-[46px] w-full border-0 border-b bg-transparent px-0 py-2.5 text-base text-[#0B0D0F] placeholder:text-[#8E96A3] transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#0B0D0F]/25 focus:border-[#0B0D0F]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Field 2: Номер телефону */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#434A54]"
                  >
                    Номер телефону *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+38 (093) 000-00-00"
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1 block min-h-[46px] w-full border-0 border-b bg-transparent px-0 py-2.5 font-mono text-base tabular-nums text-[#0B0D0F] placeholder:font-sans placeholder:text-[#8E96A3] transition-colors focus:outline-none ${
                      errors.phone
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#0B0D0F]/25 focus:border-[#0B0D0F]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Field 3: Модель авто */}
                <div>
                  <label
                    htmlFor="booking-model"
                    className="block text-xs font-semibold text-[#434A54]"
                  >
                    Модель авто (наприклад, Range Rover Sport 2019) *
                  </label>
                  <input
                    id="booking-model"
                    type="text"
                    value={carModel}
                    onChange={(e) => {
                      onCarModelChange(e.target.value);
                      if (errors.carModel)
                        setErrors((prev) => ({ ...prev, carModel: undefined }));
                    }}
                    placeholder="Range Rover Sport 2019"
                    aria-invalid={Boolean(errors.carModel)}
                    className={`mt-1 block min-h-[46px] w-full border-0 border-b bg-transparent px-0 py-2.5 text-base text-[#0B0D0F] placeholder:text-[#8E96A3] transition-colors focus:outline-none ${
                      errors.carModel
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#0B0D0F]/25 focus:border-[#0B0D0F]'
                    }`}
                  />
                  {errors.carModel && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.carModel}</span>
                    </p>
                  )}
                </div>

                {/* Field 4: Короткий опис запиту або послуга */}
                <div>
                  <label
                    htmlFor="booking-request"
                    className="block text-xs font-semibold text-[#434A54]"
                  >
                    Короткий опис запиту або послуга
                  </label>
                  <textarea
                    ref={requestInputRef}
                    id="booking-request"
                    rows={3}
                    value={serviceRequest}
                    onChange={(e) => onServiceRequestChange(e.target.value)}
                    placeholder="Опишіть симптоми або оберіть послугу з каталогу вище..."
                    className="mt-1 block w-full resize-none border-0 border-b border-[#0B0D0F]/25 bg-transparent px-0 py-2.5 text-base text-[#0B0D0F] placeholder:text-[#8E96A3] transition-colors focus:border-[#0B0D0F] focus:outline-none"
                  />
                </div>

                {/* Black button with white text and arrow */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-md bg-[#0B0D0F] px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#D4550F] active:bg-[#B8470B] cursor-pointer whitespace-nowrap"
                  >
                    <span>НАДІСЛАТИ ЗАЯВКУ</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
