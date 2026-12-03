export type CatalogCategoryId =
  | 'diagnostics'
  | 'air-suspension'
  | 'maintenance'
  | 'engine-chassis';

export interface SpecializationModel {
  id: string;
  title: string;
  description: string;
  defaultModelHint: string;
  image: string;
  imageAlt: string;
}

export interface DiagnosticSpec {
  index: string;
  name: string;
  details: string;
}

export interface CatalogWorkItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceFrom: string;
}

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  summary: string;
  items: CatalogWorkItem[];
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  carModel: string;
  serviceRequest: string;
}

export const IMAGES = {
  brandLogo: '/assets/aistudio/images_fce3265f.jpg',
  rrSport: '/src/assets/images/rr_sport_studio_1796299690844.jpg',
  rrDefenderVelar: '/src/assets/images/rr_defender_velar_1796299690461.jpg',
  premiumWorkshop: '/src/assets/images/case_bmw_suspension_1796299122029.jpg',
  rrHeadlightMacro: '/src/assets/images/rr_headlight_closeup_1796299691231.jpg',
  rrInteriorDark: '/src/assets/images/rr_interior_luxury_1796299691494.jpg',
  rrWideEditorial: '/src/assets/images/rr_wide_architectural_1796299692810.jpg',
  v8EngineMacro: '/src/assets/images/service_v8_engine_1796299120546.jpg',
} as const;

export const WORKSHOP_CONTACTS = {
  brandName: 'V8 SERVICE',
  founded: 'EST. 2017',
  address: 'м. Київ, вул. Волинська, 65',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D0%BC.+%D0%9A%D0%B8%D1%97%D0%B2,+%D0%B2%D1%83%D0%BB.+%D0%92%D0%BE%D0%BB%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%B0,+65',
  phoneDisplay: '+38 (093) 471-20-10',
  phoneShort: '093 471 20 10',
  phoneHref: 'tel:+380934712010',
  telegramUrl: 'https://t.me/+380934712010',
  viberUrl: 'viber://chat?number=%2B380934712010',
  hours: 'Пн–Сб: 09:00 – 19:00',
  hoursWeekend: 'Нд: за попереднім записом',
};

export const HERO_METRICS = [
  {
    value: 'З 2017',
    label: 'Профільна робота з Range Rover, Land Rover та преміум-сегментом',
  },
  {
    value: 'JLR SDD',
    label: 'Дилерське ПЗ Pathfinder, SDD та профільна мотор-тестер осцилографія',
  },
  {
    value: '100%',
    label: 'Фото- та відеофіксація прихованих дефектів до початку ремонту',
  },
  {
    value: 'Київ',
    label: 'Зручний заїзд і закрита територія: вул. Волинська, 65',
  },
];

export const SPECIALIZATION_MODELS: SpecializationModel[] = [
  {
    id: 'range-rover-sport',
    title: 'RANGE ROVER & SPORT',
    description: 'ТО, двигуни, ремонт та калібрування пневмопідвіски.',
    defaultModelHint: 'Range Rover Sport',
    image: IMAGES.rrSport,
    imageAlt: 'Чорний Range Rover Sport у темній архітектурній студії V8 Service',
  },
  {
    id: 'velar-evoque-defender',
    title: 'VELAR, EVOQUE & DEFENDER',
    description: 'складна автоелектрика, електронні блоки, ходова.',
    defaultModelHint: 'Land Rover Defender / Range Rover Velar',
    image: IMAGES.rrDefenderVelar,
    imageAlt: 'Land Rover Defender та Range Rover Velar у сучасному сервісному просторі',
  },
  {
    id: 'premium-german',
    title: 'ПРЕМІУМ-КЛАС (BMW, MB, VAG)',
    description: "комп'ютерна та осцилографічна діагностика, ремонт вузлів.",
    defaultModelHint: 'BMW / Mercedes-Benz / Audi',
    image: IMAGES.premiumWorkshop,
    imageAlt: 'Обслуговування преміального кросовера на стенді 3D розвал-сходження',
  },
];

export const DIAGNOSTIC_SPECS: DiagnosticSpec[] = [
  {
    index: '01',
    name: "Комп'ютерна діагностика",
    details: 'JLR SDD, Pathfinder, профільні сканери',
  },
  {
    index: '02',
    name: 'Автоелектрика',
    details: 'пошук несправностей шин CAN / LIN, ремонт проводки',
  },
  {
    index: '03',
    name: 'Осцилографія',
    details: 'точна перевірка датчиків та синхронізації ГРМ',
  },
  {
    index: '04',
    name: 'Пневмопідвіска',
    details: 'пошук витоків, ремонт компресорів, калібрування',
  },
  {
    index: '05',
    name: 'Механіка та ТО',
    details: 'регламентне обслуговування, двигуни, гальмівна система',
  },
];

export const SERVICE_CATALOG: CatalogCategory[] = [
  {
    id: 'diagnostics',
    label: 'Діагностика та електрика',
    summary:
      "Точний пошук першопричини без методу «заміни навмання». Працюємо дилерським софтом JLR SDD, Pathfinder та багатоканальним осцилографом.",
    items: [
      {
        id: 'diag-jlr-full',
        title: "Комплексна комп'ютерна діагностика (JLR SDD / Pathfinder / дилерські сканери)",
        description:
          'Повне опитування всіх блоків керування, аналіз параметрів у реальному часі, перевірка корекцій паливної системи та турбонаддуву.',
        duration: '1 год',
        priceFrom: 'від 1 200 грн',
      },
      {
        id: 'diag-oscilloscope',
        title: 'Осцилографічна перевірка датчиків та синхронізації ГРМ',
        description:
          'Перевірка фаз газорозподілу без розбирання двигуна, діагностика ДПКВ/ДПРВ, пропусків запалювання та роботи форсунок.',
        duration: '1,5 год',
        priceFrom: 'від 1 800 грн',
      },
      {
        id: 'diag-can-lin',
        title: 'Пошук несправностей шин CAN / LIN та ремонт електропроводки',
        description:
          'Відновлення окислених роз’ємів, усунення витоків струму, ремонт жгутів підкапотного простору та днища.',
        duration: 'від 2 год',
        priceFrom: 'від 1 600 грн',
      },
      {
        id: 'diag-ecu-coding',
        title: 'Адаптація, оновлення та прив’язка електронних блоків',
        description:
          'Оновлення прошивок блоків BCM, PCM, ABS, адаптація дросельної заслінки, АКПП та систем допомоги водію.',
        duration: '1–2 год',
        priceFrom: 'від 1 500 грн',
      },
    ],
  },
  {
    id: 'air-suspension',
    label: 'Пневмопідвіска',
    summary:
      'Повний цикл обслуговування пневматичних систем Range Rover, Land Rover, Mercedes-Benz, Audi та Porsche з точним калібруванням висоти.',
    items: [
      {
        id: 'air-leak-test',
        title: 'Діагностика пневмосистеми та точний пошук витоків повітря',
        description:
          'Перевірка герметичності пневмобалонів, блоку клапанів, ресивера, магістралей та тиску компресора.',
        duration: '1 год',
        priceFrom: 'від 1 100 грн',
      },
      {
        id: 'air-compressor',
        title: 'Ремонт або заміна компресора пневмопідвіски (Hitachi / AMK)',
        description:
          'Заміна осушувача, поршневого кільця, реле керування, чистка клапана скидання тиску та контроль продуктивності.',
        duration: '2,5 год',
        priceFrom: 'від 2 400 грн',
      },
      {
        id: 'air-struts',
        title: 'Заміна пневмостійок, пневмобалонів та блоків клапанів',
        description:
          'Акуратний демонтаж без пошкодження штуцерів, заміна ущільнень і перевірка герметичності під робочим тиском.',
        duration: '2–3 год',
        priceFrom: 'від 2 200 грн',
      },
      {
        id: 'air-calibration',
        title: 'Калібрування датчиків рівня кузова та адаптація висоти',
        description:
          'Заміна тяг і датчиків положення, дилерське виставлення кліренсу по 4 осях з точністю до 0,5 мм.',
        duration: '1 год',
        priceFrom: 'від 1 300 грн',
      },
    ],
  },
  {
    id: 'maintenance',
    label: 'Регламентне ТО',
    summary:
      'Планове обслуговування за заводськими регламентами з підбором оригінальних витратних матеріалів і прозорим актом огляду ходової.',
    items: [
      {
        id: 'to-oil-filters',
        title: 'Планове ТО: заміна оливи ДВС та всіх фільтрів',
        description:
          'Заміна моторної оливи за допусками виробника, масляного, повітряного, салонного та паливного фільтрів + скидання сервісного інтервалу.',
        duration: '1,5 год',
        priceFrom: 'від 1 600 грн',
      },
      {
        id: 'to-atf-zf',
        title: 'Заміна оливи в АКПП ZF 8HP, роздавальній коробці та редукторах',
        description:
          'Заміна піддона-фільтра, очищення магнітів, виставлення рівня за температурою та контроль адаптацій коробки.',
        duration: '2,5 год',
        priceFrom: 'від 2 600 грн',
      },
      {
        id: 'to-brakes',
        title: 'Обслуговування гальмівної системи та заміна рідини DOT 4 / 5.1',
        description:
          'Заміна дисків і колодок, чистка ступиць, ревізія напрямних супортів і апаратна прокачка контурів.',
        duration: '2 год',
        priceFrom: 'від 1 700 грн',
      },
      {
        id: 'to-prepurchase',
        title: 'Передпродажна перевірка преміум-авто перед купівлею',
        description:
          "Комп'ютерна діагностика, ендоскопія, огляд на підйомнику, перевірка пневми та детальний висновок з кошторисом вкладень.",
        duration: '2 год',
        priceFrom: 'від 2 500 грн',
      },
    ],
  },
  {
    id: 'engine-chassis',
    label: 'Ремонт двигуна та ходової',
    summary:
      'Складні механічні роботи з дотриманням моментів затягування: від заміни ланцюгів ГРМ V6/V8 до перебирання багатоважільної підвіски.',
    items: [
      {
        id: 'eng-timing-chains',
        title: 'Заміна комплектів ланцюгів та ременів ГРМ (3.0 TDV6, 3.0/5.0 SC, V8)',
        description:
          'Виставлення фаз фірмовим спецінструментом, заміна натягувачів, заспокоювачів, сальників та перевірка тиску оливи.',
        duration: '1–3 дні',
        priceFrom: 'від 14 000 грн',
      },
      {
        id: 'eng-cooling-turbos',
        title: 'Ремонт системи охолодження, теплообмінників та турбонаддуву',
        description:
          'Опресування контуру охолодження, заміна патрубків, помпи, термостатів, ревізія актуаторів та герметичності впуску.',
        duration: '3–6 год',
        priceFrom: 'від 2 800 грн',
      },
      {
        id: 'chassis-suspension',
        title: 'Діагностика та ремонт багатоважільної ходової частини',
        description:
          'Заміна сайлентблоків, кульових опор, важелів, ступичних підшипників, стабілізаторів та активних систем ACE/Dynamic.',
        duration: '2–5 год',
        priceFrom: 'від 1 400 грн',
      },
      {
        id: 'chassis-steering',
        title: 'Ремонт рульових рейок та 3D розвал-сходження',
        description:
          'Усунення люфтів і стуків рульового механізму, заміна тяг і наконечників, точна геометрія коліс після ремонту.',
        duration: '1,5–4 год',
        priceFrom: 'від 1 500 грн',
      },
    ],
  },
];
