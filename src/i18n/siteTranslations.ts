import type { AdminLang } from '@/types/admin';

export interface SiteTranslations {
  nav: {
    home: string;
    catalog: string;
    projects: string;
    about: string;
    contacts: string;
    cart: string;
    requestQuote: string;
    requestQuoteVat: string;
    deliveryBar: string;
    searchPlaceholder: string;
    searchShort: string;
    find: string;
    lightMode: string;
    darkMode: string;
  };
  footer: {
    blurb: string;
    catalogTitle: string;
    companyTitle: string;
    salesTitle: string;
    allModels: string;
    aboutLink: string;
    branchesLink: string;
    cartLink: string;
    quoteLink: string;
    engineeringCta: string;
    vatNote: string;
    rights: string;
  };
  home: {
    badge: string;
    heroTitleBefore: string;
    heroTitleHighlight: string;
    heroTitleAfter: string;
    heroDesc: string;
    ctaCatalog: string;
    ctaSelect: string;
    trustStock: string;
    trustPromo: string;
    stats: Array<{ value: string; label: string }>;
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesAll: string;
    featuredEyebrow: string;
    featuredTitle: string;
    chipFans: string;
    chipHeaters: string;
    chipBio: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industriesCta: string;
    advantagesEyebrow: string;
    advantagesTitle: string;
    advantagesDesc: string;
    advantages: Array<{ title: string; description: string }>;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaQuote: string;
    ctaContacts: string;
  };
  product: {
    inStock: string;
    onOrder: string;
    airflow: string;
    power: string;
    pressure: string;
    noise: string;
    withVat: string;
    addToCart: string;
    inCart: string;
    details: string;
    buyNow: string;
    requestQuoteB2B: string;
    downloadDatasheet: string;
    tabSpecs: string;
    tabDesc: string;
    tabDocs: string;
    relatedEyebrow: string;
    relatedTitle: string;
    allCatalog: string;
    notFound: string;
    backToCatalog: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    desc: string;
    foundModels: string;
    filtersTitle: string;
    filtersBtn: string;
    categories: string;
    allCategories: string;
    availability: string;
    inStockOnly: string;
    featuredOnly: string;
    protectionClass: string;
    any: string;
    minAirflow: string;
    maxPower: string;
    resetFilters: string;
    resetAll: string;
    searchPlaceholder: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAirflow: string;
    sortPower: string;
    showing: string;
    emptyTitle: string;
    emptyDesc: string;
    showResults: string;
  };
  cart: {
    eyebrow: string;
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    goCatalog: string;
    itemsInOrder: string;
    clearCart: string;
    deliveryMethod: string;
    summaryTitle: string;
    promoHint: string;
    promoPlaceholder: string;
    apply: string;
    equipment: string;
    discount: string;
    delivery: string;
    free: string;
    toPay: string;
    inclVat: string;
    checkoutBtn: string;
    continueShopping: string;
    openCart: string;
    drawerTitle: string;
    perUnit: string;
  };
  checkout: {
    eyebrow: string;
    title: string;
    desc: string;
    step1: string;
    step2: string;
    step3: string;
    business: string;
    businessDesc: string;
    individual: string;
    individualDesc: string;
    fullName: string;
    phone: string;
    email: string;
    companyName: string;
    inn: string;
    legalAddress: string;
    region: string;
    address: string;
    comment: string;
    summaryTitle: string;
    submit: string;
    submitting: string;
    backToCart: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  about: {
    eyebrow: string;
    title: string;
    cta: string;
    missionLabel: string;
    missionTitle: string;
    historyLabel: string;
    historyTitle: string;
    certsLabel: string;
    certsTitle: string;
    branchesPrefix: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    desc: string;
    salesLabel: string;
    emailLabel: string;
    scheduleLabel: string;
    warehouseLabel: string;
    branchesTitle: string;
    branchesDesc: string;
    openMap: string;
    formTitle: string;
    formDesc: string;
    sendBtn: string;
    faqEyebrow: string;
    faqTitle: string;
  };
  notFound: {
    code: string;
    title: string;
    desc: string;
    toCatalog: string;
    toHome: string;
  };
  orderSuccess: {
    badge: string;
    title: string;
    desc: string;
    orderNumber: string;
    customerTitle: string;
    deliveryTitle: string;
    specTitle: string;
    subtotal: string;
    discount: string;
    delivery: string;
    total: string;
    downloadBtn: string;
    printBtn: string;
    backToCatalog: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    desc: string;
    photosLabel: string;
    filterAll: string;
    filterFans: string;
    filterHeaters: string;
    filterPads: string;
    filterBio: string;
    openPhoto: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaSimilar: string;
  };
  categoriesMap: Record<string, { name: string; desc: string }>;
}

export const SITE_TRANSLATIONS: Record<AdminLang, SiteTranslations> = {
  ru: {
    nav: {
      home: 'Главная',
      catalog: 'Каталог',
      projects: 'Работы',
      about: 'О компании',
      contacts: 'Контакты',
      cart: 'Корзина',
      requestQuote: 'Запросить КП',
      requestQuoteVat: 'Запросить КП с НДС',
      deliveryBar: 'Ташкент · Доставка по всему Узбекистану',
      searchPlaceholder: 'Поиск по модели, артикулу (AF-FAN-1380) или типу...',
      searchShort: 'Поиск модели...',
      find: 'Найти',
      lightMode: 'Светлая тема',
      darkMode: 'Тёмная тема',
    },
    footer: {
      blurb:
        'Промышленное и коммерческое вентиляционное оборудование с инженерным подбором, официальной гарантией и отгрузкой со склада в Ташкенте.',
      catalogTitle: 'Каталог оборудования',
      companyTitle: 'Компания и сервис',
      salesTitle: 'Отдел B2B-продаж',
      allModels: 'Весь каталог вентиляторов',
      aboutLink: 'О компании AIRFAN',
      branchesLink: 'Региональные склады и контакты',
      cartLink: 'Корзина и расчёт заказа',
      quoteLink: 'Запросить коммерческое предложение',
      engineeringCta: 'Инженерный подбор оборудования',
      vatNote: 'Цены указаны в UZS с учётом НДС 12%',
      rights: 'Все права защищены.',
    },
    home: {
      badge: 'B2B-поставка промышленной вентиляции · Узбекистан',
      heroTitleBefore: 'Инженерные системы вентиляции ',
      heroTitleHighlight: 'промышленного',
      heroTitleAfter: ' уровня',
      heroDesc:
        'Промышленные вентиляторы, отопительные агрегаты, гофро-панели и био-охладители со склада в Ташкенте. Расчёт под объект, договор с НДС 12% и гарантия до 24 месяцев.',
      ctaCatalog: 'Перейти в каталог',
      ctaSelect: 'Подобрать оборудование',
      trustStock: 'В наличии более 320 позиций',
      trustPromo: 'Промокод B2B: AIRFAN10 (−10%)',
      stats: [
        { value: '15+', label: 'лет в промышленной вентиляции' },
        { value: '450+', label: 'коммерческих объектов по РУз' },
        { value: '24 мес', label: 'официальная гарантия и сервис' },
        { value: '2 400 м²', label: 'собственный склад в Ташкенте' },
      ],
      categoriesEyebrow: 'Номенклатура AIRFAN',
      categoriesTitle: 'Категории оборудования',
      categoriesAll: 'Смотреть все модели',
      featuredEyebrow: 'Популярные решения',
      featuredTitle: 'Востребованные модели на складе',
      chipFans: 'Вентиляторы',
      chipHeaters: 'Отопление',
      chipBio: 'Био-охладители',
      industriesEyebrow: 'Отраслевые решения',
      industriesTitle: 'Оборудование, рассчитанное на реальные нагрузки',
      industriesCta: 'Подобрать серию',
      advantagesEyebrow: 'Преимущества B2B',
      advantagesTitle: 'Почему проектные и монтажные компании выбирают AIRFAN',
      advantagesDesc:
        'Мы не просто продаём вентиляторы — мы берём на себя расчёт воздухообмена, комплектацию, логистику и постгарантийную поддержку.',
      advantages: [
        { title: 'Европейский стандарт качества', description: 'Сертификаты ISO 9001:2015, CE и проверка каждой партии перед отгрузкой.' },
        { title: 'Точный инженерный расчёт', description: 'Подбираем модель по кратности воздухообмена, мощности и уровню шума.' },
        { title: 'Быстрая логистика по РУз', description: 'Отгрузка со склада в Ташкенте в день оплаты. Доставка по всем регионам.' },
        { title: 'Энергоэффективность до 80%', description: 'Испарительные био-охладители и EC-турбины снижают затраты на электричество.' },
        { title: 'Наличие запчастей и сервиса', description: 'Собственный склад двигателей, лопастей, панелей и комплектующих.' },
        { title: 'Прозрачный B2B-договор с НДС', description: 'ЭСФ через Didox / Soliq, официальный договор, паспорта и гарантийные талоны.' },
      ],
      ctaEyebrow: 'Бесплатный инженерный подбор',
      ctaTitle: 'Нужен расчёт вентиляции для вашего объекта или смета с НДС?',
      ctaDesc:
        'Оставьте заявку — подберём оптимальную модель по производительности и уровню шума, выставим официальное КП в течение рабочего дня.',
      ctaQuote: 'Запросить КП',
      ctaContacts: 'Контакты и склады',
    },
    product: {
      inStock: 'В наличии',
      onOrder: 'Под заказ',
      airflow: 'Расход',
      power: 'Мощность',
      pressure: 'Давление',
      noise: 'Шум',
      withVat: 'с НДС 12%',
      addToCart: 'В корзину',
      inCart: 'В корзине',
      details: 'Подробнее',
      buyNow: 'Купить и оформить заказ',
      requestQuoteB2B: 'Запросить КП для юрлица',
      downloadDatasheet: 'Скачать тех. паспорт',
      tabSpecs: 'Технические характеристики',
      tabDesc: 'Описание и применение',
      tabDocs: 'Документация и гарантия',
      relatedEyebrow: 'Рекомендации',
      relatedTitle: 'Похожие модели и комплектующие',
      allCatalog: 'Весь каталог',
      notFound: 'Модель не найдена',
      backToCatalog: 'Вернуться в каталог',
    },
    catalog: {
      eyebrow: 'Каталог оборудования',
      title: 'Каталог промышленных вентиляторов',
      desc: 'Подберите вентиляторы, отопительные агрегаты, гофро-панели, био-охладители и воздушные фильтры.',
      foundModels: 'Найдено моделей',
      filtersTitle: 'Фильтры подбора',
      filtersBtn: 'Фильтры',
      categories: 'Категории',
      allCategories: 'Все категории',
      availability: 'Наличие и статус',
      inStockOnly: 'Только в наличии на складе',
      featuredOnly: 'Хиты и рекомендации B2B',
      protectionClass: 'Класс защиты корпуса',
      any: 'Любой',
      minAirflow: 'Мин. расход',
      maxPower: 'Макс. мощность',
      resetFilters: 'Сбросить все фильтры',
      resetAll: 'Сбросить всё',
      searchPlaceholder: 'Поиск по названию, артикулу, серии...',
      sortPopular: 'По популярности',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      sortAirflow: 'По расходу (макс.)',
      sortPower: 'По мощности (мин.)',
      showing: 'Показано',
      emptyTitle: 'По вашему запросу ничего не найдено',
      emptyDesc: 'Попробуйте смягчить параметры производительности, мощности или сбросить фильтры.',
      showResults: 'Показать',
    },
    cart: {
      eyebrow: 'Корзина заказа',
      title: 'Ваша спецификация AIRFAN',
      emptyTitle: 'Корзина пока пуста',
      emptyDesc: 'Перейдите в каталог, чтобы выбрать оборудование с актуальными ценами в UZS.',
      goCatalog: 'Перейти в каталог',
      itemsInOrder: 'Позиции в заказе',
      clearCart: 'Очистить корзину',
      deliveryMethod: 'Способ получения заказа',
      summaryTitle: 'Итого по заказу',
      promoHint: 'Промокод (OPT5 или AIRFAN10)',
      promoPlaceholder: 'Введите промокод',
      apply: 'Применить',
      equipment: 'Оборудование',
      discount: 'Скидка',
      delivery: 'Доставка',
      free: 'Бесплатно',
      toPay: 'К оплате',
      inclVat: 'Включая НДС 12%',
      checkoutBtn: 'Перейти к оформлению',
      continueShopping: 'Продолжить подбор',
      openCart: 'Перейти в корзину',
      drawerTitle: 'Корзина',
      perUnit: 'шт.',
    },
    checkout: {
      eyebrow: 'Оформление заказа',
      title: 'Оформление заявки и счёта',
      desc: 'Поддерживаем заказы от физических лиц и юридических лиц (B2B) с выставлением официального счёта и НДС 12%.',
      step1: '1. Покупатель и контакты',
      step2: '2. Доставка и адрес',
      step3: '3. Способ оплаты',
      business: 'Юридическое лицо (B2B)',
      businessDesc: 'Договор, счёт с НДС 12%, ЭСФ',
      individual: 'Физическое лицо',
      individualDesc: 'Быстрый заказ по паспорту / чеку',
      fullName: 'ФИО контактного лица *',
      phone: 'Телефон *',
      email: 'Email *',
      companyName: 'Наименование организации *',
      inn: 'ИНН (9 цифр) *',
      legalAddress: 'Юридический адрес (для договора)',
      region: 'Регион / область *',
      address: 'Адрес объекта / склада *',
      comment: 'Комментарий к заказу',
      summaryTitle: 'Состав заказа',
      submit: 'Подтвердить заказ',
      submitting: 'Оформление...',
      backToCart: 'Вернуться в корзину',
      emptyTitle: 'В корзине нет товаров',
      emptyDesc: 'Сначала добавьте оборудование из каталога AIRFAN.',
    },
    about: {
      eyebrow: 'О компании',
      title: 'AIRFAN — промышленный стандарт вентиляции в Узбекистане',
      cta: 'Обсудить проект',
      missionLabel: 'Наша миссия',
      missionTitle: 'Энергоэффективный воздух для современного бизнеса',
      historyLabel: 'История развития',
      historyTitle: 'Путь от поставщика до технологического партнёра',
      certsLabel: 'Сертификация',
      certsTitle: 'Подтверждённые стандарты качества',
      branchesPrefix: 'Региональные склады в городах:',
    },
    contacts: {
      eyebrow: 'Контакты и склады',
      title: 'Свяжитесь с инженерным отделом AIRFAN',
      desc: 'Офис и центральный склад в Ташкенте, а также региональные представительства по всему Узбекистану.',
      salesLabel: 'Отдел продаж',
      emailLabel: 'Для заявок и КП',
      scheduleLabel: 'График работы',
      warehouseLabel: 'Центральный склад',
      branchesTitle: 'Филиалы и склады',
      branchesDesc: 'Выберите город для просмотра адреса и графика отгрузки.',
      openMap: 'Открыть на карте',
      formTitle: 'Обратная связь',
      formDesc: 'Оставьте заявку на подбор оборудования, расчёт КП или сервисное обслуживание.',
      sendBtn: 'Отправить заявку',
      faqEyebrow: 'Частые вопросы',
      faqTitle: 'Условия поставки, оплаты и гарантии',
    },
    notFound: {
      code: 'Ошибка 404',
      title: 'Страница не найдена',
      desc: 'Возможно, вы перешли по устаревшей ссылке. Вернитесь на главную или откройте каталог.',
      toCatalog: 'Открыть каталог',
      toHome: 'На главную',
    },
    orderSuccess: {
      badge: 'Заявка принята',
      title: 'Спасибо за заказ в AIRFAN!',
      desc: 'Наш менеджер свяжется с вами в течение 30 минут в рабочее время для подтверждения наличия и отгрузки.',
      orderNumber: 'Номер заказа:',
      customerTitle: 'Данные получателя',
      deliveryTitle: 'Доставка и оплата',
      specTitle: 'Спецификация оборудования',
      subtotal: 'Сумма товаров',
      discount: 'Скидка',
      delivery: 'Доставка',
      total: 'Итого с НДС 12%',
      downloadBtn: 'Скачать спецификацию',
      printBtn: 'Распечатать',
      backToCatalog: 'Вернуться в каталог',
    },
    projects: {
      eyebrow: 'Фото выполненных работ',
      title: 'Реализованные объекты AIRFAN',
      desc: 'Примеры монтажа промышленных вентиляторов, отопительных агрегатов, гофра-панелей и био-охладителей на теплицах, складах и производственных объектах.',
      photosLabel: 'Фотографий',
      filterAll: 'Все работы',
      filterFans: 'Вентиляторы',
      filterHeaters: 'Отопление',
      filterPads: 'Гофра-панели',
      filterBio: 'Био-охладители',
      openPhoto: 'Открыть фото',
      ctaEyebrow: 'Проектирование и монтаж',
      ctaTitle: 'Нужна такая же система вентиляции или охлаждения для вашего объекта?',
      ctaDesc: 'Подберём оборудование по площади и нагрузкам, подготовим спецификацию и коммерческое предложение с НДС 12%.',
      ctaSimilar: 'Запросить расчёт',
    },
    categoriesMap: {
      fans: {
        name: 'Промышленные вентиляторы',
        desc: 'Вытяжные осевые вентиляторы высокой производительности для теплиц, ферм, складов и цехов',
      },
      heaters: {
        name: 'Отопительные агрегаты',
        desc: 'Водяные тепловентиляторы с медным теплообменником для обогрева больших помещений',
      },
      'cooling-pads': {
        name: 'Гофра охладительные панели',
        desc: 'Испарительные целлюлозные панели для эффективного снижения температуры в жарком климате',
      },
      'bio-coolers': {
        name: 'Био-охладители AIRFAN',
        desc: 'Энергоэффективные испарительные кондиционеры для заводов, мечетей, складов и террас',
      },
      filters: {
        name: 'Воздушные фильтры',
        desc: 'Умные настенные системы фильтрации и приточной очистки воздуха для офисов и квартир',
      },
    },
  },
  uz: {
    nav: {
      home: 'Bosh sahifa',
      catalog: 'Katalog',
      projects: 'Ishlarimiz',
      about: 'Kompaniya haqida',
      contacts: 'Aloqa',
      cart: 'Savatcha',
      requestQuote: 'KP so‘rash',
      requestQuoteVat: 'QQS bilan KP so‘rash',
      deliveryBar: 'Toshkent · Butun O‘zbekiston bo‘ylab yetkazib berish',
      searchPlaceholder: 'Model, artikul (AF-FAN-1380) yoki turi bo‘yicha qidirish...',
      searchShort: 'Model qidirish...',
      find: 'Qidirish',
      lightMode: 'Yorug‘ rejim',
      darkMode: 'Qorong‘i rejim',
    },
    footer: {
      blurb:
        'Muhandislik tanlovi, rasmiy kafolat va Toshkent omboridan yetkazib berish bilan sanoat ventilyatsiya uskunalari.',
      catalogTitle: 'Uskunalar katalogi',
      companyTitle: 'Kompaniya va servis',
      salesTitle: 'B2B savdo bo‘limi',
      allModels: 'Barcha ventilyatorlar katalogi',
      aboutLink: 'AIRFAN kompaniyasi haqida',
      branchesLink: 'Hududiy omborlar va aloqa',
      cartLink: 'Savatcha va buyurtma hisobi',
      quoteLink: 'Tijorat taklifini so‘rash',
      engineeringCta: 'Uskunalarni muhandislik tanlash',
      vatNote: 'Narxlar UZS da, 12% QQS bilan ko‘rsatilgan',
      rights: 'Barcha huquqlar himoyalangan.',
    },
    home: {
      badge: 'Sanoat ventilyatsiyasi B2B yetkazib berish · O‘zbekiston',
      heroTitleBefore: '',
      heroTitleHighlight: 'Sanoat darajasidagi',
      heroTitleAfter: ' muhandislik ventilyatsiya tizimlari',
      heroDesc:
        'Sanoat ventilyatorlari, isitish agregatlari, gofra panellar va bio-sovutgichlar Toshkent omboridan. Obyekt bo‘yicha hisob, 12% QQS shartnoma va 24 oy kafolat.',
      ctaCatalog: 'Katalogga o‘tish',
      ctaSelect: 'Uskuna tanlash',
      trustStock: 'Omborda 320+ turdagi mahsulot',
      trustPromo: 'B2B promokod: AIRFAN10 (−10%)',
      stats: [
        { value: '15+', label: 'yil sanoat ventilyatsiyasida' },
        { value: '450+', label: 'bajarilgan tijorat obyektlari' },
        { value: '24 oy', label: 'rasmiy kafolat va servis' },
        { value: '2 400 m²', label: 'Toshkentdagi shaxsiy ombor' },
      ],
      categoriesEyebrow: 'AIRFAN nomenklaturasi',
      categoriesTitle: 'Uskuna toifalari',
      categoriesAll: 'Barcha modellarni ko‘rish',
      featuredEyebrow: 'Ommabop yechimlar',
      featuredTitle: 'Ombordagi talabgir modellar',
      chipFans: 'Ventilyatorlar',
      chipHeaters: 'Isitish',
      chipBio: 'Bio-sovutgichlar',
      industriesEyebrow: 'Soha yechimlari',
      industriesTitle: 'Haqiqiy yuklamalar uchun mo‘ljallangan uskunalar',
      industriesCta: 'Seriyani tanlash',
      advantagesEyebrow: 'B2B afzalliklari',
      advantagesTitle: 'Nega loyiha va montaj kompaniyalari AIRFANni tanlaydi',
      advantagesDesc:
        'Biz shunchaki uskuna sotmaymiz — havo almashinuvi hisobi, komplektatsiya, logistika va kafolatdan keyingi xizmatni ham o‘z zimmamizga olamiz.',
      advantages: [
        { title: 'Yevropa sifat standarti', description: 'ISO 9001:2015, CE sertifikatlari va har bir partiya nazorati.' },
        { title: 'Aniq muhandislik hisobi', description: 'Havo almashinuvi, quvvat va shovqin darajasiga qarab model tanlaymiz.' },
        { title: 'Tezkor logistika', description: 'To‘lov kunida Toshkent omboridan yuklash va barcha viloyatlarga yetkazish.' },
        { title: '80% gacha energiya tejash', description: 'Bug‘lanishli bio-sovutgichlar va EC-turbinalar elektr xarajatini kamaytiradi.' },
        { title: 'Ehtiyot qismlar va servis', description: 'Dvigatel, parrak, panel va butlovchi qismlar doim omborda.' },
        { title: 'QQS bilan rasmiy shartnoma', description: 'Didox / Soliq orqali EHF, pasport va kafolat taloni.' },
      ],
      ctaEyebrow: 'Bepul muhandislik tanlovi',
      ctaTitle: 'Obyektingiz uchun ventilyatsiya hisobi yoki QQS bilan smeta kerakmi?',
      ctaDesc:
        'So‘rov qoldiring — unumdorlik va shovqin bo‘yicha optimal modelni tanlab, bir ish kuni ichida rasmiy KP yuboramiz.',
      ctaQuote: 'KP so‘rash',
      ctaContacts: 'Aloqa va omborlar',
    },
    product: {
      inStock: 'Mavjud',
      onOrder: 'Buyurtmaga',
      airflow: 'Havo sarfi',
      power: 'Quvvat',
      pressure: 'Bosim',
      noise: 'Shovqin',
      withVat: '12% QQS bilan',
      addToCart: 'Savatchaga',
      inCart: 'Savatchada',
      details: 'Batafsil',
      buyNow: 'Sotib olish va rasmiylashtirish',
      requestQuoteB2B: 'Yuridik shaxs uchun KP',
      downloadDatasheet: 'Tex. pasportni yuklash',
      tabSpecs: 'Texnik xususiyatlar',
      tabDesc: 'Tavsif va qo‘llanilishi',
      tabDocs: 'Hujjatlar va kafolat',
      relatedEyebrow: 'Tavsiyalar',
      relatedTitle: 'O‘xshash modellar va butlovchilar',
      allCatalog: 'Butun katalog',
      notFound: 'Model topilmadi',
      backToCatalog: 'Katalogga qaytish',
    },
    catalog: {
      eyebrow: 'Uskunalar katalogi',
      title: 'Sanoat ventilyatorlari katalogi',
      desc: 'Ventilyatorlar, isitish agregatlari, gofra panellar, bio-sovutgichlar va havo filtrlarini tanlang.',
      foundModels: 'Topilgan modellar',
      filtersTitle: 'Saralash filtrlari',
      filtersBtn: 'Filtrlar',
      categories: 'Toifalar',
      allCategories: 'Barcha toifalar',
      availability: 'Mavjudlik va holat',
      inStockOnly: 'Faqat omborda mavjud',
      featuredOnly: 'B2B tavsiyalari',
      protectionClass: 'Himoya sinfi',
      any: 'Istalgan',
      minAirflow: 'Min. sarf',
      maxPower: 'Maks. quvvat',
      resetFilters: 'Barcha filtrlarni tozalash',
      resetAll: 'Hammasini tozalash',
      searchPlaceholder: 'Nomi, artikul, seriya bo‘yicha qidirish...',
      sortPopular: 'Ommabopligi bo‘yicha',
      sortPriceAsc: 'Avval arzonroq',
      sortPriceDesc: 'Avval qimmatroq',
      sortAirflow: 'Sarf bo‘yicha (maks.)',
      sortPower: 'Quvvat bo‘yicha (min.)',
      showing: 'Ko‘rsatilmoqda',
      emptyTitle: 'So‘rovingiz bo‘yicha hech narsa topilmadi',
      emptyDesc: 'Filtrlarni yumshating yoki barcha filtrlarni tozalang.',
      showResults: 'Ko‘rsatish',
    },
    cart: {
      eyebrow: 'Buyurtma savatchasi',
      title: 'Sizning AIRFAN spetsifikatsiyangiz',
      emptyTitle: 'Savatcha hozircha bo‘sh',
      emptyDesc: 'UZS narxlardagi uskunalarni tanlash uchun katalogga o‘ting.',
      goCatalog: 'Katalogga o‘tish',
      itemsInOrder: 'Buyurtmadagi pozitsiyalar',
      clearCart: 'Savatchani tozalash',
      deliveryMethod: 'Yetkazib berish usuli',
      summaryTitle: 'Buyurtma yakuni',
      promoHint: 'Promokod (OPT5 yoki AIRFAN10)',
      promoPlaceholder: 'Promokodni kiriting',
      apply: 'Qo‘llash',
      equipment: 'Uskunalar',
      discount: 'Chegirma',
      delivery: 'Yetkazib berish',
      free: 'Bepul',
      toPay: 'To‘lovga',
      inclVat: '12% QQS bilan',
      checkoutBtn: 'Rasmiylashtirishga o‘tish',
      continueShopping: 'Tanlovni davom ettirish',
      openCart: 'Savatchaga o‘tish',
      drawerTitle: 'Savatcha',
      perUnit: 'dona',
    },
    checkout: {
      eyebrow: 'Buyurtmani rasmiylashtirish',
      title: 'Ariza va hisob-faktura rasmiylashtirish',
      desc: 'Jismoniy va yuridik shaxslar (B2B) uchun 12% QQS bilan rasmiy hisob.',
      step1: '1. Xaridor va aloqa',
      step2: '2. Yetkazib berish va manzil',
      step3: '3. To‘lov usuli',
      business: 'Yuridik shaxs (B2B)',
      businessDesc: 'Shartnoma, 12% QQS hisob, EHF',
      individual: 'Jismoniy shaxs',
      individualDesc: 'Tezkor buyurtma / chek bilan',
      fullName: 'Aloqa shaxsi F.I.Sh. *',
      phone: 'Telefon *',
      email: 'Email *',
      companyName: 'Tashkilot nomi *',
      inn: 'STIR (9 raqam) *',
      legalAddress: 'Yuridik manzil',
      region: 'Viloyat / shahar *',
      address: 'Obyekt / ombor manzili *',
      comment: 'Buyurtmaga izoh',
      summaryTitle: 'Buyurtma tarkibi',
      submit: 'Buyurtmani tasdiqlash',
      submitting: 'Rasmiylashtirilmoqda...',
      backToCart: 'Savatchaga qaytish',
      emptyTitle: 'Savatchada mahsulot yo‘q',
      emptyDesc: 'Avval AIRFAN katalogidan uskuna qo‘shing.',
    },
    about: {
      eyebrow: 'Kompaniya haqida',
      title: 'AIRFAN — O‘zbekistonda sanoat ventilyatsiyasi standarti',
      cta: 'Loyihani muhokama qilish',
      missionLabel: 'Bizning missiyamiz',
      missionTitle: 'Zamonaviy biznes uchun energiya samarador havo',
      historyLabel: 'Rivojlanish tarixi',
      historyTitle: 'Yetkazib beruvchidan texnologik hamkorgacha',
      certsLabel: 'Sertifikatlash',
      certsTitle: 'Tasdiqlangan sifat standartlari',
      branchesPrefix: 'Hududiy omborlar shaharlari:',
    },
    contacts: {
      eyebrow: 'Aloqa va omborlar',
      title: 'AIRFAN muhandislik bo‘limi bilan bog‘laning',
      desc: 'Toshkentdagi bosh ofis va markaziy ombor hamda hududiy vakolatxonalar.',
      salesLabel: 'Savdo bo‘limi',
      emailLabel: 'So‘rov va KP uchun',
      scheduleLabel: 'Ish tartibi',
      warehouseLabel: 'Markaziy ombor',
      branchesTitle: 'Filiallar va omborlar',
      branchesDesc: 'Manzil va ish vaqtini ko‘rish uchun shaharni tanlang.',
      openMap: 'Xaritada ochish',
      formTitle: 'Qayta aloqa',
      formDesc: 'Uskuna tanlash, KP hisobi yoki servis uchun ariza qoldiring.',
      sendBtn: 'Arizani yuborish',
      faqEyebrow: 'Ko‘p beriladigan savollar',
      faqTitle: 'Yetkazish, to‘lov va kafolat shartlari',
    },
    notFound: {
      code: '404 xato',
      title: 'Sahifa topilmadi',
      desc: 'Havola eskirgan bo‘lishi mumkin. Bosh sahifa yoki katalogga qayting.',
      toCatalog: 'Katalogga o‘tish',
      toHome: 'Bosh sahifaga',
    },
    orderSuccess: {
      badge: 'Buyurtma qabul qilindi',
      title: 'AIRFAN dan buyurtma berganingiz uchun rahmat!',
      desc: 'Menejerimiz mavjudlik va yuklashni tasdiqlash uchun 30 daqiqa ichida bog‘lanadi.',
      orderNumber: 'Buyurtma raqami:',
      customerTitle: 'Qabul qiluvchi ma’lumotlari',
      deliveryTitle: 'Yetkazish va to‘lov',
      specTitle: 'Uskuna spetsifikatsiyasi',
      subtotal: 'Mahsulotlar summasi',
      discount: 'Chegirma',
      delivery: 'Yetkazish',
      total: 'Jami 12% QQS bilan',
      downloadBtn: 'Spetsifikatsiyani yuklash',
      printBtn: 'Chop etish',
      backToCatalog: 'Katalogga qaytish',
    },
    projects: {
      eyebrow: 'Bajarilgan ishlar suratlari',
      title: 'AIRFAN amalga oshirgan obyektlar',
      desc: 'Issiqxona, ombor va ishlab chiqarish binolarida sanoat ventilyatorlari, isitish agregatlari, gofra panellar va bio-sovutgichlar montajidan namuna suratlar.',
      photosLabel: 'Suratlar',
      filterAll: 'Barcha ishlar',
      filterFans: 'Ventilyatorlar',
      filterHeaters: 'Isitish',
      filterPads: 'Gofra panellar',
      filterBio: 'Bio-sovutgichlar',
      openPhoto: 'Suratni ochish',
      ctaEyebrow: 'Loyihalash va montaj',
      ctaTitle: 'Obyektingiz uchun shunday ventilyatsiya yoki sovutish tizimi kerakmi?',
      ctaDesc: 'Maydon va yuklamaga qarab uskunani tanlaymiz va 12% QQS bilan tijorat taklifini tayyorlaymiz.',
      ctaSimilar: 'Hisob-kitob so‘rash',
    },
    categoriesMap: {
      fans: {
        name: 'Sanoat ventilyatorlari',
        desc: 'Issiqxona, ferma, ombor va sexlar uchun yuqori unumdorlikdagi ventilyatorlar',
      },
      heaters: {
        name: 'Isitish agregatlari',
        desc: 'Katta binolarni isitish uchun mis issiqlik almashtirgichli suvli teploventilyatorlar',
      },
      'cooling-pads': {
        name: 'Gofra sovutish panellari',
        desc: 'Issiq iqlimda haroratni samarali pasaytiruvchi selluloza panellar',
      },
      'bio-coolers': {
        name: 'AIRFAN bio-sovutgichlari',
        desc: 'Zavod, masjid, ombor va terrasalar uchun energiya tejovchi konditsionerlar',
      },
      filters: {
        name: 'Havo filtrlari',
        desc: 'Ofis va xonadonlar uchun aqlli devoriy havo tozalash tizimlari',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      catalog: 'Catalog',
      projects: 'Projects',
      about: 'About',
      contacts: 'Contacts',
      cart: 'Cart',
      requestQuote: 'Request Quote',
      requestQuoteVat: 'Request Quote (VAT)',
      deliveryBar: 'Tashkent · Delivery across Uzbekistan',
      searchPlaceholder: 'Search by model, SKU (AF-FAN-1380), or type...',
      searchShort: 'Search model...',
      find: 'Search',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
    },
    footer: {
      blurb:
        'Industrial and commercial ventilation equipment with engineering sizing, official warranty, and dispatch from our Tashkent warehouse.',
      catalogTitle: 'Equipment Catalog',
      companyTitle: 'Company & Service',
      salesTitle: 'B2B Sales Team',
      allModels: 'All ventilation models',
      aboutLink: 'About AIRFAN',
      branchesLink: 'Regional warehouses & contacts',
      cartLink: 'Cart & order estimate',
      quoteLink: 'Request commercial quote',
      engineeringCta: 'Engineering sizing support',
      vatNote: 'Prices in UZS include 12% VAT',
      rights: 'All rights reserved.',
    },
    home: {
      badge: 'Industrial Ventilation B2B Supply · Uzbekistan',
      heroTitleBefore: 'Engineering ventilation systems of ',
      heroTitleHighlight: 'industrial',
      heroTitleAfter: ' grade',
      heroDesc:
        'Exhaust fans, water heating units, cooling pads, and evaporative bio-coolers from Tashkent stock. Custom sizing, 12% VAT contracts, and up to 24 months warranty.',
      ctaCatalog: 'Explore Catalog',
      ctaSelect: 'Get Sizing Help',
      trustStock: '320+ SKUs in stock',
      trustPromo: 'B2B promo: AIRFAN10 (−10%)',
      stats: [
        { value: '15+', label: 'years in industrial HVAC' },
        { value: '450+', label: 'commercial projects delivered' },
        { value: '24 mo', label: 'official warranty & service' },
        { value: '2 400 m²', label: 'warehouse in Tashkent' },
      ],
      categoriesEyebrow: 'AIRFAN Lineup',
      categoriesTitle: 'Equipment Categories',
      categoriesAll: 'View all models',
      featuredEyebrow: 'Popular Solutions',
      featuredTitle: 'Top In-Stock Models',
      chipFans: 'Fans',
      chipHeaters: 'Heaters',
      chipBio: 'Bio-Coolers',
      industriesEyebrow: 'Industry Solutions',
      industriesTitle: 'Engineered for demanding commercial loads',
      industriesCta: 'Select series',
      advantagesEyebrow: 'B2B Advantages',
      advantagesTitle: 'Why contractors and factories choose AIRFAN',
      advantagesDesc:
        'Beyond hardware supply, we handle airflow calculations, automation matching, logistics, and post-warranty support.',
      advantages: [
        { title: 'European quality standard', description: 'ISO 9001:2015, CE certification and batch inspection before dispatch.' },
        { title: 'Accurate engineering sizing', description: 'Matched to air exchange rate, static pressure, and noise requirements.' },
        { title: 'Fast nationwide logistics', description: 'Same-day dispatch from Tashkent and carrier delivery to every region.' },
        { title: 'Up to 80% energy savings', description: 'Evaporative bio-coolers and EC turbines cut electricity consumption.' },
        { title: 'Spare parts & service', description: 'Local stock of motors, blades, cooling pads, and accessories.' },
        { title: 'Transparent VAT contracts', description: 'Official B2B invoicing, Didox / Soliq e-invoices, and full documentation.' },
      ],
      ctaEyebrow: 'Free Engineering Sizing',
      ctaTitle: 'Need a ventilation calculation or VAT quote for your facility?',
      ctaDesc:
        'Leave a request — we will recommend the optimal model and send an official quote within one business day.',
      ctaQuote: 'Request Quote',
      ctaContacts: 'Contacts & Warehouses',
    },
    product: {
      inStock: 'In stock',
      onOrder: 'On order',
      airflow: 'Airflow',
      power: 'Power',
      pressure: 'Pressure',
      noise: 'Noise',
      withVat: 'incl. 12% VAT',
      addToCart: 'Add to cart',
      inCart: 'In cart',
      details: 'Details',
      buyNow: 'Buy & Checkout',
      requestQuoteB2B: 'Request B2B Quote',
      downloadDatasheet: 'Download datasheet',
      tabSpecs: 'Technical Specifications',
      tabDesc: 'Description & Applications',
      tabDocs: 'Documents & Warranty',
      relatedEyebrow: 'Recommended',
      relatedTitle: 'Related models & accessories',
      allCatalog: 'All catalog',
      notFound: 'Product not found',
      backToCatalog: 'Back to catalog',
    },
    catalog: {
      eyebrow: 'Equipment Catalog',
      title: 'Industrial Ventilation Catalog',
      desc: 'Choose industrial exhaust fans, heating units, cooling pads, bio-coolers, and smart air filters.',
      foundModels: 'Models found',
      filtersTitle: 'Filters',
      filtersBtn: 'Filters',
      categories: 'Categories',
      allCategories: 'All categories',
      availability: 'Availability',
      inStockOnly: 'In stock only',
      featuredOnly: 'B2B recommendations',
      protectionClass: 'IP Protection Class',
      any: 'Any',
      minAirflow: 'Min. airflow',
      maxPower: 'Max. power',
      resetFilters: 'Reset all filters',
      resetAll: 'Reset all',
      searchPlaceholder: 'Search by name, SKU, series...',
      sortPopular: 'Most popular',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      sortAirflow: 'Airflow (max)',
      sortPower: 'Power (min)',
      showing: 'Showing',
      emptyTitle: 'No products match your filters',
      emptyDesc: 'Try widening airflow/power limits or resetting filters.',
      showResults: 'Show',
    },
    cart: {
      eyebrow: 'Order Cart',
      title: 'Your AIRFAN Specification',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'Browse the catalog to add equipment with live UZS pricing.',
      goCatalog: 'Go to catalog',
      itemsInOrder: 'Items in order',
      clearCart: 'Clear cart',
      deliveryMethod: 'Delivery method',
      summaryTitle: 'Order Summary',
      promoHint: 'Promo code (OPT5 or AIRFAN10)',
      promoPlaceholder: 'Enter promo code',
      apply: 'Apply',
      equipment: 'Equipment',
      discount: 'Discount',
      delivery: 'Delivery',
      free: 'Free',
      toPay: 'Total due',
      inclVat: 'Including 12% VAT',
      checkoutBtn: 'Proceed to checkout',
      continueShopping: 'Continue shopping',
      openCart: 'View cart',
      drawerTitle: 'Cart',
      perUnit: 'pcs',
    },
    checkout: {
      eyebrow: 'Checkout',
      title: 'Order & Invoice Details',
      desc: 'Supporting both individual and corporate (B2B) orders with official 12% VAT invoices.',
      step1: '1. Buyer & contacts',
      step2: '2. Delivery & address',
      step3: '3. Payment method',
      business: 'Business / Legal entity (B2B)',
      businessDesc: 'Contract, 12% VAT invoice, e-invoice',
      individual: 'Individual',
      individualDesc: 'Fast order with receipt',
      fullName: 'Full name *',
      phone: 'Phone *',
      email: 'Email *',
      companyName: 'Company name *',
      inn: 'Tax ID / INN (9 digits) *',
      legalAddress: 'Legal address',
      region: 'Region *',
      address: 'Delivery address *',
      comment: 'Order comment',
      summaryTitle: 'Order Items',
      submit: 'Confirm order',
      submitting: 'Submitting...',
      backToCart: 'Back to cart',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'Add equipment from the AIRFAN catalog first.',
    },
    about: {
      eyebrow: 'About Us',
      title: 'AIRFAN — Industrial Ventilation Standard in Uzbekistan',
      cta: 'Discuss project',
      missionLabel: 'Our Mission',
      missionTitle: 'Energy-efficient airflow for modern industry',
      historyLabel: 'Our History',
      historyTitle: 'From supplier to engineering partner',
      certsLabel: 'Certifications',
      certsTitle: 'Verified quality standards',
      branchesPrefix: 'Regional warehouses:',
    },
    contacts: {
      eyebrow: 'Contacts & Warehouses',
      title: 'Contact the AIRFAN Engineering Team',
      desc: 'Head office and central warehouse in Tashkent plus regional branches across Uzbekistan.',
      salesLabel: 'Sales team',
      emailLabel: 'Quotes & inquiries',
      scheduleLabel: 'Working hours',
      warehouseLabel: 'Central warehouse',
      branchesTitle: 'Branches & Warehouses',
      branchesDesc: 'Choose a city to view its address and dispatch schedule.',
      openMap: 'Open on map',
      formTitle: 'Send a Message',
      formDesc: 'Request equipment sizing, a commercial quote, or service support.',
      sendBtn: 'Submit request',
      faqEyebrow: 'FAQ',
      faqTitle: 'Delivery, payment & warranty terms',
    },
    notFound: {
      code: 'Error 404',
      title: 'Page not found',
      desc: 'The link may be outdated. Return home or browse the catalog.',
      toCatalog: 'Open catalog',
      toHome: 'Go home',
    },
    orderSuccess: {
      badge: 'Order received',
      title: 'Thank you for ordering with AIRFAN!',
      desc: 'Our manager will contact you within 30 business minutes to confirm availability and dispatch.',
      orderNumber: 'Order number:',
      customerTitle: 'Recipient Details',
      deliveryTitle: 'Delivery & Payment',
      specTitle: 'Equipment Specification',
      subtotal: 'Subtotal',
      discount: 'Discount',
      delivery: 'Delivery',
      total: 'Total incl. 12% VAT',
      downloadBtn: 'Download summary',
      printBtn: 'Print',
      backToCatalog: 'Back to catalog',
    },
    projects: {
      eyebrow: 'Completed Installations',
      title: 'AIRFAN Project Gallery',
      desc: 'Real installation photos of industrial fans, hydronic heaters, cooling pads, and evaporative bio-coolers across greenhouses, warehouses, and workshops.',
      photosLabel: 'Photos',
      filterAll: 'All projects',
      filterFans: 'Fans',
      filterHeaters: 'Heating',
      filterPads: 'Cooling pads',
      filterBio: 'Bio-coolers',
      openPhoto: 'Open photo',
      ctaEyebrow: 'Engineering & Installation',
      ctaTitle: 'Need a similar ventilation or cooling system for your facility?',
      ctaDesc: 'We size the equipment for your building and deliver a complete specification with a 12% VAT quote.',
      ctaSimilar: 'Request quote',
    },
    categoriesMap: {
      fans: {
        name: 'Industrial Fans',
        desc: 'High-airflow exhaust axial fans for greenhouses, farms, warehouses, and workshops',
      },
      heaters: {
        name: 'Heating Units',
        desc: 'Water air heaters with copper heat exchangers for large industrial spaces',
      },
      'cooling-pads': {
        name: 'Evaporative Cooling Pads',
        desc: 'Honeycomb cellulose pads for effective temperature reduction in hot climates',
      },
      'bio-coolers': {
        name: 'AIRFAN Bio-Coolers',
        desc: 'Energy-efficient evaporative coolers for factories, mosques, warehouses, and terraces',
      },
      filters: {
        name: 'Air Filters',
        desc: 'Smart wall-mounted air filtration and fresh air units for offices and homes',
      },
    },
  },
};

