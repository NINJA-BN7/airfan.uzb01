import type { AdminLang } from '@/types/admin';

export interface AdminTranslations {
  nav: {
    dashboard: string;
    products: string;
    orders: string;
    inquiries: string;
    analytics: string;
    settings: string;
    storefront: string;
    logout: string;
  };
  topbar: {
    panelTitle: string;
    lightMode: string;
    darkMode: string;
    adminRole: string;
    searchHint: string;
  };
  status: {
    new: string;
    in_progress: string;
    delivered: string;
    cancelled: string;
    resolved: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    kpiRevenue: string;
    kpiOrders: string;
    kpiProducts: string;
    kpiInquiries: string;
    salesDynamics: string;
    categoryShare: string;
    recentOrders: string;
    popularProducts: string;
    viewAll: string;
    period7d: string;
    period30d: string;
    period6m: string;
    colOrder: string;
    colClient: string;
    colDate: string;
    colTotal: string;
    colStatus: string;
    noOrders: string;
    inStock: string;
    outOfStock: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    search: string;
    all: string;
    exportCsv: string;
    reset: string;
    close: string;
    actions: string;
    loading: string;
  };
  products: {
    title: string;
    subtitle: string;
    addBtn: string;
    editTitle: string;
    addTitle: string;
    deleteConfirmTitle: string;
    deleteConfirmDesc: string;
    allCategories: string;
    allVoltages: string;
    allStock: string;
    inStockOnly: string;
    outOfStockOnly: string;
    showing: string;
  };
  orders: {
    title: string;
    subtitle: string;
    detailTitle: string;
    statusHistory: string;
    customerInfo: string;
    itemsList: string;
    deliveryPayment: string;
    empty: string;
  };
  inquiries: {
    title: string;
    subtitle: string;
    detailTitle: string;
    managerNote: string;
    empty: string;
    receivedAt: string;
  };
  analytics: {
    title: string;
    subtitle: string;
    avgCheck: string;
    deliveryRate: string;
    inventoryValue: string;
    b2bShare: string;
    revenueByCategory: string;
    ordersTrend: string;
    topProducts: string;
  };
  settings: {
    title: string;
    subtitle: string;
    companySection: string;
    contactsSection: string;
    currencySection: string;
    telegramSection: string;
    testTelegram: string;
    resetDemo: string;
    goToSite: string;
    logoutBtn: string;
    saved: string;
  };
  login: {
    title: string;
    subtitle: string;
    username: string;
    password: string;
    submit: string;
    demoHint: string;
    error: string;
    backToSite: string;
  };
}

export const ADMIN_TRANSLATIONS: Record<AdminLang, AdminTranslations> = {
  ru: {
    nav: {
      dashboard: 'Dashboard',
      products: 'Товары',
      orders: 'Заказы',
      inquiries: 'Заявки',
      analytics: 'Аналитика',
      settings: 'Настройки',
      storefront: 'На сайт',
      logout: 'Выйти',
    },
    topbar: {
      panelTitle: 'Панель управления',
      lightMode: 'Светлая тема',
      darkMode: 'Тёмная тема',
      adminRole: 'Администратор',
      searchHint: 'Управление каталогом, B2B-заказами и заявками',
    },
    status: {
      new: 'Новый',
      in_progress: 'В обработке',
      delivered: 'Доставлен',
      cancelled: 'Отменён',
      resolved: 'Завершена',
    },
    dashboard: {
      title: 'Обзор бизнеса AIRFAN',
      subtitle: 'Ключевые показатели продаж, заказов и входящих заявок в реальном времени.',
      kpiRevenue: 'Общая выручка',
      kpiOrders: 'Количество заказов',
      kpiProducts: 'Количество товаров',
      kpiInquiries: 'Новые заявки',
      salesDynamics: 'Динамика продаж (UZS)',
      categoryShare: 'Категории оборудования',
      recentOrders: 'Последние 5 заказов',
      popularProducts: 'Популярные товары',
      viewAll: 'Смотреть все',
      period7d: '7 дней',
      period30d: '30 дней',
      period6m: '6 мес.',
      colOrder: 'Заказ',
      colClient: 'Клиент',
      colDate: 'Дата',
      colTotal: 'Сумма',
      colStatus: 'Статус',
      noOrders: 'Заказов пока нет',
      inStock: 'В наличии',
      outOfStock: 'Под заказ',
    },
    common: {
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      edit: 'Изменить',
      add: 'Добавить',
      search: 'Поиск...',
      all: 'Все',
      exportCsv: 'Экспорт CSV',
      reset: 'Сбросить',
      close: 'Закрыть',
      actions: 'Действия',
      loading: 'Загрузка...',
    },
    products: {
      title: 'Управление товарами',
      subtitle: 'Полный CRUD каталога промышленных вентиляторов и автоматики.',
      addBtn: 'Добавить товар',
      editTitle: 'Редактирование товара',
      addTitle: 'Новый товар',
      deleteConfirmTitle: 'Удалить товар из каталога?',
      deleteConfirmDesc: 'Это действие удалит позицию из локальной базы и витрины магазина.',
      allCategories: 'Все категории',
      allVoltages: 'Любое напряжение',
      allStock: 'Любое наличие',
      inStockOnly: 'В наличии',
      outOfStockOnly: 'Нет в наличии',
      showing: 'Показано',
    },
    orders: {
      title: 'Управление заказами',
      subtitle: 'Обработка B2B и B2C заказов, смена статусов и аудит истории.',
      detailTitle: 'Карточка заказа',
      statusHistory: 'История статусов',
      customerInfo: 'Данные клиента',
      itemsList: 'Состав заказа',
      deliveryPayment: 'Доставка и оплата',
      empty: 'По заданным фильтрам заказы не найдены',
    },
    inquiries: {
      title: 'Входящие заявки',
      subtitle: 'Обращения с формы контактов и запросы коммерческих предложений (КП).',
      detailTitle: 'Подробности заявки',
      managerNote: 'Комментарий менеджера',
      empty: 'Входящих заявок не найдено',
      receivedAt: 'Получено',
    },
    analytics: {
      title: 'Аналитика и отчёты',
      subtitle: 'Детальная статистика выручки, среднего чека, конверсии и структуры спроса.',
      avgCheck: 'Средний чек',
      deliveryRate: 'Доля доставленных',
      inventoryValue: 'Стоимость склада',
      b2bShare: 'Доля B2B-заказов',
      revenueByCategory: 'Выручка по категориям (млн сум)',
      ordersTrend: 'Динамика заказов и заявок',
      topProducts: 'Топ-5 товаров по выручке',
    },
    settings: {
      title: 'Настройки системы',
      subtitle: 'Профиль компании, контакты, валюта, Telegram-уведомления и управление демо-данными.',
      companySection: 'Данные компании',
      contactsSection: 'Контакты и график',
      currencySection: 'Валюта и налоги',
      telegramSection: 'Интеграция с Telegram',
      testTelegram: 'Отправить тест в Telegram',
      resetDemo: 'Сбросить демо-данные',
      goToSite: 'Перейти на сайт',
      logoutBtn: 'Выход из админки',
      saved: 'Настройки сохранены',
    },
    login: {
      title: 'Вход в AIRFAN Admin',
      subtitle: 'Защищённая система управления интернет-магазином',
      username: 'Логин',
      password: 'Пароль',
      submit: 'Войти в панель',
      demoHint: 'Тестовый доступ: логин salom · пароль 0000',
      error: 'Неверный логин или пароль. Используйте salom / 0000.',
      backToSite: 'Вернуться на сайт',
    },
  },
  uz: {
    nav: {
      dashboard: 'Boshqaruv paneli',
      products: 'Mahsulotlar',
      orders: 'Buyurtmalar',
      inquiries: 'So‘rovlar',
      analytics: 'Tahlil',
      settings: 'Sozlamalar',
      storefront: 'Saytga o‘tish',
      logout: 'Chiqish',
    },
    topbar: {
      panelTitle: 'Boshqaruv paneli',
      lightMode: 'Yorug‘ mavzu',
      darkMode: 'Qorong‘i mavzu',
      adminRole: 'Administrator',
      searchHint: 'Katalog, B2B buyurtmalar va so‘rovlarni boshqarish',
    },
    status: {
      new: 'Yangi',
      in_progress: 'Jarayonda',
      delivered: 'Yetkazildi',
      cancelled: 'Bekor qilindi',
      resolved: 'Yakunlandi',
    },
    dashboard: {
      title: 'AIRFAN biznes ko‘rsatkichlari',
      subtitle: 'Sotuvlar, buyurtmalar va yangi so‘rovlarning real vaqtdagi holati.',
      kpiRevenue: 'Umumiy daromad',
      kpiOrders: 'Buyurtmalar soni',
      kpiProducts: 'Mahsulotlar soni',
      kpiInquiries: 'Yangi so‘rovlar',
      salesDynamics: 'Sotuvlar dinamikasi (UZS)',
      categoryShare: 'Uskuna toifalari',
      recentOrders: 'Oxirgi 5 ta buyurtma',
      popularProducts: 'Ommabop mahsulotlar',
      viewAll: 'Barchasini ko‘rish',
      period7d: '7 kun',
      period30d: '30 kun',
      period6m: '6 oy',
      colOrder: 'Buyurtma',
      colClient: 'Mijoz',
      colDate: 'Sana',
      colTotal: 'Summa',
      colStatus: 'Holat',
      noOrders: 'Hozircha buyurtmalar yo‘q',
      inStock: 'Mavjud',
      outOfStock: 'Buyurtmaga',
    },
    common: {
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      delete: 'O‘chirish',
      edit: 'Tahrirlash',
      add: 'Qo‘shish',
      search: 'Qidiruv...',
      all: 'Barchasi',
      exportCsv: 'CSV eksport',
      reset: 'Tozalash',
      close: 'Yopish',
      actions: 'Amallar',
      loading: 'Yuklanmoqda...',
    },
    products: {
      title: 'Mahsulotlarni boshqarish',
      subtitle: 'Sanoat ventilyatorlari va avtomatika katalogi uchun to‘liq CRUD.',
      addBtn: 'Mahsulot qo‘shish',
      editTitle: 'Mahsulotni tahrirlash',
      addTitle: 'Yangi mahsulot',
      deleteConfirmTitle: 'Mahsulot o‘chirilsinmi?',
      deleteConfirmDesc: 'Bu amal mahsulotni katalog va vitrinadan o‘chiradi.',
      allCategories: 'Barcha toifalar',
      allVoltages: 'Barcha kuchlanish',
      allStock: 'Barcha holat',
      inStockOnly: 'Omborda mavjud',
      outOfStockOnly: 'Mavjud emas',
      showing: 'Ko‘rsatilmoqda',
    },
    orders: {
      title: 'Buyurtmalarni boshqarish',
      subtitle: 'B2B va B2C buyurtmalar, holatni o‘zgartirish va tarix.',
      detailTitle: 'Buyurtma tafsiloti',
      statusHistory: 'Holatlar tarixi',
      customerInfo: 'Mijoz ma’lumotlari',
      itemsList: 'Buyurtma tarkibi',
      deliveryPayment: 'Yetkazish va to‘lov',
      empty: 'Buyurtmalar topilmadi',
    },
    inquiries: {
      title: 'Kelib tushgan so‘rovlar',
      subtitle: 'Aloqa formasi va tijorat takliflari (KP) so‘rovlari.',
      detailTitle: 'So‘rov tafsiloti',
      managerNote: 'Menejer izohi',
      empty: 'So‘rovlar topilmadi',
      receivedAt: 'Qabul qilindi',
    },
    analytics: {
      title: 'Tahlil va hisobotlar',
      subtitle: 'Daromad, o‘rtacha chek, konversiya va talab tuzilmasi.',
      avgCheck: 'O‘rtacha chek',
      deliveryRate: 'Yetkazilgan ulush',
      inventoryValue: 'Ombor qiymati',
      b2bShare: 'B2B ulushi',
      revenueByCategory: 'Toifalar bo‘yicha daromad (mln so‘m)',
      ordersTrend: 'Buyurtma va so‘rovlar dinamikasi',
      topProducts: 'Top-5 mahsulotlar',
    },
    settings: {
      title: 'Tizim sozlamalari',
      subtitle: 'Kompaniya profili, aloqa, valyuta, Telegram va demo-ma’lumotlar.',
      companySection: 'Kompaniya ma’lumotlari',
      contactsSection: 'Aloqa va ish vaqti',
      currencySection: 'Valyuta va soliq',
      telegramSection: 'Telegram integratsiyasi',
      testTelegram: 'Telegramga test yuborish',
      resetDemo: 'Demo-ma’lumotlarni tiklash',
      goToSite: 'Saytga o‘tish',
      logoutBtn: 'Admin paneldan chiqish',
      saved: 'Sozlamalar saqlandi',
    },
    login: {
      title: 'AIRFAN Admin tizimiga kirish',
      subtitle: 'Internet-do‘konni boshqarish uchun himoyalangan panel',
      username: 'Login',
      password: 'Parol',
      submit: 'Panelga kirish',
      demoHint: 'Test kirish: login salom · parol 0000',
      error: 'Login yoki parol noto‘g‘ri. salom / 0000 dan foydalaning.',
      backToSite: 'Saytga qaytish',
    },
  },
  en: {
    nav: {
      dashboard: 'Dashboard',
      products: 'Products',
      orders: 'Orders',
      inquiries: 'Inquiries',
      analytics: 'Analytics',
      settings: 'Settings',
      storefront: 'View Site',
      logout: 'Sign Out',
    },
    topbar: {
      panelTitle: 'Admin Console',
      lightMode: 'Light theme',
      darkMode: 'Dark theme',
      adminRole: 'Administrator',
      searchHint: 'Manage catalog, B2B orders, and inquiries',
    },
    status: {
      new: 'New',
      in_progress: 'In Progress',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      resolved: 'Resolved',
    },
    dashboard: {
      title: 'AIRFAN Business Overview',
      subtitle: 'Real-time revenue, orders, inventory, and incoming lead metrics.',
      kpiRevenue: 'Total Revenue',
      kpiOrders: 'Orders Count',
      kpiProducts: 'Products Count',
      kpiInquiries: 'New Inquiries',
      salesDynamics: 'Sales Dynamics (UZS)',
      categoryShare: 'Category Distribution',
      recentOrders: 'Latest 5 Orders',
      popularProducts: 'Popular Products',
      viewAll: 'View all',
      period7d: '7 days',
      period30d: '30 days',
      period6m: '6 months',
      colOrder: 'Order',
      colClient: 'Client',
      colDate: 'Date',
      colTotal: 'Total',
      colStatus: 'Status',
      noOrders: 'No orders yet',
      inStock: 'In stock',
      outOfStock: 'On order',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      search: 'Search...',
      all: 'All',
      exportCsv: 'Export CSV',
      reset: 'Reset',
      close: 'Close',
      actions: 'Actions',
      loading: 'Loading...',
    },
    products: {
      title: 'Product Management',
      subtitle: 'Full CRUD control over industrial fans and automation catalog.',
      addBtn: 'Add Product',
      editTitle: 'Edit Product',
      addTitle: 'New Product',
      deleteConfirmTitle: 'Delete this product?',
      deleteConfirmDesc: 'This will remove the item from both the admin console and storefront.',
      allCategories: 'All categories',
      allVoltages: 'Any voltage',
      allStock: 'Any stock',
      inStockOnly: 'In stock',
      outOfStockOnly: 'Out of stock',
      showing: 'Showing',
    },
    orders: {
      title: 'Orders Management',
      subtitle: 'Process B2B & B2C orders, update statuses inline, and audit history.',
      detailTitle: 'Order Details',
      statusHistory: 'Status History',
      customerInfo: 'Customer Information',
      itemsList: 'Order Items',
      deliveryPayment: 'Delivery & Payment',
      empty: 'No orders match the current filters',
    },
    inquiries: {
      title: 'Incoming Inquiries',
      subtitle: 'Contact form submissions and commercial quote requests.',
      detailTitle: 'Inquiry Details',
      managerNote: 'Manager Note',
      empty: 'No inquiries found',
      receivedAt: 'Received',
    },
    analytics: {
      title: 'Analytics & Reports',
      subtitle: 'Deep insights on revenue, average check, conversion, and demand.',
      avgCheck: 'Avg. Order Value',
      deliveryRate: 'Delivered Rate',
      inventoryValue: 'Catalog Value',
      b2bShare: 'B2B Share',
      revenueByCategory: 'Revenue by Category (M UZS)',
      ordersTrend: 'Orders & Inquiries Trend',
      topProducts: 'Top 5 Products by Revenue',
    },
    settings: {
      title: 'System Settings',
      subtitle: 'Company profile, contacts, currency, Telegram alerts, and demo data reset.',
      companySection: 'Company Information',
      contactsSection: 'Contacts & Schedule',
      currencySection: 'Currency & Tax',
      telegramSection: 'Telegram Integration',
      testTelegram: 'Send Test Message',
      resetDemo: 'Reset Demo Data',
      goToSite: 'Go to Storefront',
      logoutBtn: 'Sign Out',
      saved: 'Settings saved',
    },
    login: {
      title: 'Sign in to AIRFAN Admin',
      subtitle: 'Protected e-commerce management workspace',
      username: 'Username',
      password: 'Password',
      submit: 'Sign In',
      demoHint: 'Test login: username salom · password 0000',
      error: 'Invalid credentials. Use salom / 0000.',
      backToSite: 'Back to website',
    },
  },
};

