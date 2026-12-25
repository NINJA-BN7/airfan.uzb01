import type { AdminLang } from '@/types/admin';

export type ProjectCategory = 'all' | 'fans' | 'heaters' | 'cooling-pads' | 'bio-coolers';

export interface ProjectItem {
  id: string;
  imageUrl: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: Record<AdminLang, string>;
  description: Record<AdminLang, string>;
  objectType: Record<AdminLang, string>;
  equipment: string[];
}

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'work-1',
    imageUrl: '/images/airfan/projects/work-1.jpg',
    category: 'fans',
    title: {
      ru: 'Вытяжная вентиляция цветочной теплицы',
      uz: 'Gulchilik issiqxonasi ventilyatsiyasi',
      en: 'Flower Greenhouse Exhaust Ventilation',
    },
    description: {
      ru: 'Линия промышленных осевых вентиляторов в торцевой стене в сочетании с подвесными циркуляционными вентиляторами для равномерного воздухообмена по всей площади.',
      uz: 'Butun maydon bo‘ylab bir tekis havo almashinuvini ta’minlash uchun devorga o‘rnatilgan o‘qli ventilyatorlar va osma sirkulyatorlar liniyasi.',
      en: 'End-wall row of industrial axial exhaust fans paired with overhead circulation fans for uniform airflow across the growing zone.',
    },
    objectType: {
      ru: 'Тепличный комплекс',
      uz: 'Issiqxona majmuasi',
      en: 'Greenhouse Complex',
    },
    equipment: ['AF-FAN-1380', 'Циркуляторы AIRFAN'],
  },
  {
    id: 'work-2',
    imageUrl: '/images/airfan/projects/work-2.jpg',
    category: 'fans',
    title: {
      ru: 'Микроклимат в стеклянном тепличном комплексе',
      uz: 'Shisha issiqxona majmuasida mikroiqlim',
      en: 'Glass Greenhouse Climate System',
    },
    description: {
      ru: 'Комплексная система вентиляции и циркуляции воздуха для выращивания зелени и салатных культур с поддержанием стабильной влажности.',
      uz: 'Ko‘kat va salat yetishtirish uchun barqaror namlik va haroratni saqlovchi kompleks ventilyatsiya tizimi.',
      en: 'Integrated ventilation and air circulation setup supporting leafy greens production with steady temperature and humidity control.',
    },
    objectType: {
      ru: 'Агрокомплекс',
      uz: 'Agromajmua',
      en: 'Agro Facility',
    },
    equipment: ['Осевые вентиляторы', 'Автоматика климата'],
  },
  {
    id: 'work-3',
    imageUrl: '/images/airfan/projects/work-3.jpg',
    category: 'heaters',
    title: {
      ru: 'Вентиляция и обогрев овощной теплицы',
      uz: 'Sabzavot issiqxonasini ventilyatsiya va isitish',
      en: 'Vegetable Greenhouse Ventilation & Heating',
    },
    description: {
      ru: 'Комбинированное оснащение теплицы: торцевые вытяжные вентиляторы для летнего сброса жары и ряд подвесных тепловентиляторов для ночного и зимнего обогрева.',
      uz: 'Yozda issiq havoni chiqarish uchun devoriy ventilyatorlar hamda qish va tungi isitish uchun osma teploventilyatorlar tizimi.',
      en: 'Combined end-wall exhaust fans for summer heat removal and suspended heating units for reliable night and winter protection.',
    },
    objectType: {
      ru: 'Овощная теплица',
      uz: 'Sabzavot issiqxonasi',
      en: 'Vegetable Greenhouse',
    },
    equipment: ['AF-FAN-1120', 'Отопительные агрегаты'],
  },
  {
    id: 'work-4',
    imageUrl: '/images/airfan/projects/work-4.jpg',
    category: 'bio-coolers',
    title: {
      ru: 'Крышный монтаж био-охладителей',
      uz: 'Tomga bio-sovutgichlarni o‘rnatish',
      en: 'Rooftop Evaporative Bio-Coolers',
    },
    description: {
      ru: 'Установка промышленных испарительных био-охладителей на кровле здания на усиленных металлических рамах с разводкой водоснабжения и дренажа.',
      uz: 'Suv ta’minoti va drenaj tizimi ulangan holda bino tomida metall karkaslarga o‘rnatilgan sanoat bio-sovutgichlari.',
      en: 'Industrial evaporative bio-coolers mounted on reinforced steel roof frames with integrated water supply and drainage piping.',
    },
    objectType: {
      ru: 'Производственное здание',
      uz: 'Ishlab chiqarish binosi',
      en: 'Industrial Building',
    },
    equipment: ['Био-охладители AIRFAN', 'Монтажные рамы'],
  },
  {
    id: 'work-5',
    imageUrl: '/images/airfan/projects/work-5.jpg',
    category: 'heaters',
    title: {
      ru: 'Линия водяного отопления в теплице',
      uz: 'Issiqxonada suvli isitish liniyasi',
      en: 'Hydronic Air Heater Line in Greenhouse',
    },
    description: {
      ru: 'Серийный монтаж водяных отопительных агрегатов на опорных стойках вдоль центральной галереи с кольцевым трубопроводом теплоносителя.',
      uz: 'Markaziy yo‘lak bo‘ylab tayanch ustunlarga o‘rnatilgan va quvur tizimiga ulangan suvli isitish agregatlari.',
      en: 'Series installation of hydronic heating units on vertical supports along the central aisle with looped hot-water supply.',
    },
    objectType: {
      ru: 'Тепличное хозяйство',
      uz: 'Issiqxona xo‘jaligi',
      en: 'Commercial Greenhouse',
    },
    equipment: ['Отопительный агрегат - 800', 'Узлы обвязки'],
  },
  {
    id: 'work-6',
    imageUrl: '/images/airfan/projects/work-6.jpg',
    category: 'cooling-pads',
    title: {
      ru: 'Стена испарительного охлаждения Cooling Pad',
      uz: 'Cooling Pad gofra sovutish devori',
      en: 'Evaporative Cooling Pad Wall',
    },
    description: {
      ru: 'Протяжённая кассетная система из целлюлозных гофра-панелей вдоль боковой стены теплицы для снижения температуры воздуха в жаркий сезон.',
      uz: 'Issiq mavsumda havo haroratini pasaytirish uchun issiqxona devori bo‘ylab o‘rnatilgan selluloza gofra panellar devori.',
      en: 'Full-length cellulose honeycomb cooling pad wall installed along the greenhouse side for effective hot-weather air cooling.',
    },
    objectType: {
      ru: 'Теплица с охладительной стеной',
      uz: 'Sovutish devorli issiqxona',
      en: 'Cooled Greenhouse',
    },
    equipment: ['Гофра охладительные панели', 'Контур орошения'],
  },
  {
    id: 'work-7',
    imageUrl: '/images/airfan/projects/work-7.jpg',
    category: 'bio-coolers',
    title: {
      ru: 'Фасадный монтаж линейки био-охладителей',
      uz: 'Fasadga bio-sovutgichlar liniyasini o‘rnatish',
      en: 'Facade-Mounted Bio-Cooler Array',
    },
    description: {
      ru: 'Наружный ряд энергоэффективных испарительных охладителей на настенных кронштейнах с отводными воздуховодами для охлаждения цеха или склада.',
      uz: 'Sex yoki omborni sovutish uchun havo kanallari bilan devoriy kronshteynlarga o‘rnatilgan bio-sovutgichlar qatori.',
      en: 'Row of wall-bracketed evaporative coolers with curved supply ducts delivering fresh cooled air into a workshop or warehouse.',
    },
    objectType: {
      ru: 'Цех / складское помещение',
      uz: 'Sex / ombor bino',
      en: 'Workshop / Warehouse',
    },
    equipment: ['Био-охладители AIRFAN', 'Воздуховоды'],
  },
];
