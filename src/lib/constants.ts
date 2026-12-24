export const COMPANY_INFO = {
  brand: 'AIRFAN',
  legalName: 'ООО «AIRFAN INDUSTRIAL SYSTEMS»',
  inn: '309482716',
  phone: import.meta.env.VITE_SUPPORT_PHONE || '+998 71 200 45 80',
  salesPhone: '+998 90 118 45 80',
  email: import.meta.env.VITE_SUPPORT_EMAIL || 'sales@airfan.uz',
  engineeringEmail: 'engineering@airfan.uz',
  address: 'г. Ташкент, Сергелийский район, промзона «Янги Хаёт», ул. Бинокор, 42',
  schedule: 'Пн–Сб: 09:00–18:00 · Вс: выходной',
  telegram: '@airfan_uz',
  foundedYear: 2011,
};

export const PROMO_CODES: Record<string, { discountPercent: number; label: string; minTotal: number }> = {
  AIRFAN10: {
    discountPercent: 10,
    label: 'Скидка B2B 10% по промокоду AIRFAN10',
    minTotal: 5000000,
  },
  OPT5: {
    discountPercent: 5,
    label: 'Оптовая скидка 5% по промокоду OPT5',
    minTotal: 0,
  },
};

export const DELIVERY_OPTIONS = [
  {
    id: 'pickup',
    title: 'Самовывоз со склада в Ташкенте',
    description: 'Бесплатная погрузка и проверка комплектации. Сергели, ул. Бинокор, 42',
    price: 0,
    eta: 'В день оплаты / заказа',
  },
  {
    id: 'tashkent',
    title: 'Доставка по Ташкенту',
    description: 'Собственный автопарк с гидробортом до объекта или склада',
    price: 180000,
    freeFrom: 15000000,
    eta: '1 рабочий день',
  },
  {
    id: 'regions',
    title: 'Доставка по регионам Узбекистана',
    description: 'Отправка транспортной компанией (Самарканд, Бухара, Навои, Фергана и др.)',
    price: 350000,
    freeFrom: 35000000,
    eta: '2–4 рабочих дня',
  },
] as const;

export const PAYMENT_OPTIONS = [
  {
    id: 'invoice',
    title: 'Безналичный расчёт (счёт с НДС 12%)',
    description: 'Официальный договор, ЭСФ через Didox / Soliq, полный пакет документов для юрлиц',
  },
  {
    id: 'cash',
    title: 'Наличные при получении',
    description: 'Оплата курьеру или на складе при отгрузке с выдачей чека',
  },
  {
    id: 'card',
    title: 'Корпоративная или банковская карта',
    description: 'UzCard, Humo, Visa, Mastercard, а также оплата через Click / Payme',
  },
] as const;

export const UZBEKISTAN_REGIONS = [
  'Ташкент',
  'Ташкентская область',
  'Самаркандская область',
  'Бухарская область',
  'Навоийская область',
  'Ферганская область',
  'Андижанская область',
  'Наманганская область',
  'Кашкадарьинская область',
  'Сурхандарьинская область',
  'Джизакская область',
  'Сырдарьинская область',
  'Хорезмская область',
  'Республика Каракалпакстан',
] as const;

export const REGIONAL_BRANCHES = [
  {
    id: 'tashkent',
    city: 'Ташкент (Головной офис и склад)',
    address: 'Сергелийский район, промзона «Янги Хаёт», ул. Бинокор, 42',
    phone: '+998 71 200 45 80',
    email: 'tashkent@airfan.uz',
    hours: 'Пн–Сб: 09:00–18:00',
    warehouseArea: '2 400 м²',
    stockInfo: 'В наличии более 320 позиций',
    coords: { lat: 41.2145, lng: 69.2187 },
  },
  {
    id: 'samarkand',
    city: 'Самарканд',
    address: 'ул. Мирзо Улугбека, 114, логистический блок Б',
    phone: '+998 66 234 18 90',
    email: 'samarkand@airfan.uz',
    hours: 'Пн–Пт: 09:00–18:00, Сб: 09:00–15:00',
    warehouseArea: '650 м²',
    stockInfo: 'Ходовые осевые и канальные серии',
    coords: { lat: 39.6542, lng: 66.9597 },
  },
  {
    id: 'bukhara',
    city: 'Бухара',
    address: 'ул. Гиждуванская, 68А, индустриальный парк',
    phone: '+998 65 221 62 40',
    email: 'bukhara@airfan.uz',
    hours: 'Пн–Пт: 09:00–18:00',
    warehouseArea: '480 м²',
    stockInfo: 'Поставка под заказ за 48 часов',
    coords: { lat: 39.7747, lng: 64.4286 },
  },
  {
    id: 'navoi',
    city: 'Навои',
    address: 'Промышленная зона СИЭЗ «Навои», сектор 4',
    phone: '+998 79 224 09 35',
    email: 'navoi@airfan.uz',
    hours: 'Пн–Пт: 08:30–17:30',
    warehouseArea: '800 м²',
    stockInfo: 'Промышленные радиальные серии и взрывозащита',
    coords: { lat: 40.0844, lng: 65.3792 },
  },
  {
    id: 'fergana',
    city: 'Фергана',
    address: 'ул. Аль-Фергани, 89, технокомплекс «Водий»',
    phone: '+998 73 244 71 20',
    email: 'fergana@airfan.uz',
    hours: 'Пн–Сб: 09:00–17:30',
    warehouseArea: '520 м²',
    stockInfo: 'Решения для текстильных и пищевых фабрик',
    coords: { lat: 40.3842, lng: 71.7843 },
  },
] as const;

