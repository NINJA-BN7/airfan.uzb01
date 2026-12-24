-- ============================================================================
-- AIRFAN Complete Seed Data (6 Categories + 12 Products + Default Settings)
-- AIRFAN Complete Seed Data (5 Real Categories + 10 Real Products + Settings)
-- Run AFTER supabase/schema.sql
-- ============================================================================

insert into public.settings (
  id, brand_name, legal_name, inn, address, schedule,
  phone, sales_phone, email, engineering_email,
  currency, vat_percent, telegram_enabled, notify_on_order, notify_on_inquiry
)
values (
  'storefront',
  'AIRFAN',
  'ООО «AIRFAN INDUSTRIAL SYSTEMS»',
  '309482716',
  'г. Ташкент, Сергелийский район, промзона «Янги Хаёт», ул. Бинокор, 42',
  'Пн–Сб: 09:00–18:00 · Вс: выходной',
  '+998 71 200 45 80',
  '+998 90 118 45 80',
  'sales@airfan.uz',
  'engineering@airfan.uz',
  'UZS',
  12.0,
  false,
  true,
  true
)
on conflict (id) do nothing;

insert into public.categories (slug, name, short_description, image_url, sort_order)
values
  ('axial', 'Осевые вентиляторы', 'Высокая производительность при низком сопротивлении для складов, ангаров и цехов', '/images/axial-fan.svg', 1),
  ('centrifugal', 'Радиальные (центробежные)', 'Высоконапорные спиральные «улитки» для промышленной вытяжки и аспирации', '/images/centrifugal-fan.svg', 2),
  ('duct', 'Канальные вентиляторы', 'Компактный монтаж в круглые и прямоугольные воздуховоды коммерческих зданий', '/images/duct-fan.svg', 3),
  ('roof', 'Крышные вентиляторы', 'Всепогодные агрегаты с защитой от осадков для кровли ТРЦ, заводов и паркингов', '/images/roof-fan.svg', 4),
  ('exhaust', 'Вытяжные установки', 'Шумоизолированные блоки для кухонь HoReCa, пищевых производств и чистых зон', '/images/industrial-hood.svg', 5),
  ('automation', 'Автоматика и управление', 'Частотные преобразователи, регуляторы скорости и щиты диспетчеризации HVAC', '/images/automation-panel.svg', 6)
  ('fans', 'Промышленные вентиляторы', 'Вытяжные осевые вентиляторы высокой производительности для теплиц, ферм, складов и цехов', '/images/airfan/cat-fan-1380.png', 1),
  ('heaters', 'Отопительные агрегаты', 'Водяные тепловентиляторы с медным теплообменником для обогрева больших помещений', '/images/airfan/cat-heater-510.png', 2),
  ('cooling-pads', 'Гофра охладительные панели', 'Испарительные целлюлозные панели для эффективного снижения температуры в жарком климате', '/images/airfan/cat-cooling-pad-1.png', 3),
  ('bio-coolers', 'Био-охладители AIRFAN', 'Энергоэффективные испарительные кондиционеры для заводов, мечетей, складов и террас', '/images/airfan/cat-bio-cooler-1.png', 4),
  ('filters', 'Воздушные фильтры', 'Умные настенные системы фильтрации и приточной очистки воздуха для офисов и квартир', '/images/airfan/aura-smart-air.png', 5)
on conflict (slug) do update set
  name = excluded.name,
  short_description = excluded.short_description,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order;

insert into public.products (
  sku, slug, name, series, category_slug, category_name,
  short_description, description, applications, features,
  short_description, description,
  price_uzs, old_price_uzs, in_stock, stock_qty, is_featured, is_new, badge,
  rating, reviews_count, image_url, gallery, specs, certifications
)
values
  (
    'AF-AX-400-4E', 'airfan-ax-400-promyshlennyj-osevoj-ventilyator', 'AIRFAN AX-400 Pro', 'AX Series',
    'axial', 'Осевые вентиляторы',
    'Настенный промышленный осевой вентилятор Ø400 мм для цехов, складов и автосервисов.',
    'Промышленный осевой вентилятор серии AX-400 Pro предназначен для перемещения больших объёмов чистого или слабозапылённого воздуха при малых потерях давления.',
    '["Складские и логистические терминалы","Производственные цеха и мастерские","Тепличные комплексы","Подземные паркинги"]'::jsonb,
    '["Порошковое покрытие RAL 7016","Ресурс подшипников 40 000 ч","Встроенная термозащита","Работа с частотным преобразователем"]'::jsonb,
    2450000, 2790000, true, 18, true, false, 'Хит продаж', 4.9, 34,
    '/images/axial-fan.svg', '["/images/axial-fan.svg","/images/duct-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":4200,"pressurePa":145,"powerKw":0.25,"voltageV":"220 В / 1~","speedRpm":1400,"noiseDb":58,"diameterMm":400,"protectionClass":"IP54","tempRangeC":"-30…+55 °C","weightKg":11.4,"dimensionsMm":"520 × 520 × 210 мм","housingMaterial":"Оцинкованная сталь с полимерным покрытием","impellerMaterial":"Литой алюминиевый сплав","motorClass":"Класс изоляции F / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE","ГОСТ 11442-90"]'::jsonb
    'AF-FAN-1380', 'promyshlennyj-ventilyator-airfan-1380', 'Промышленный вентилятор — 1380', 'Industrial Exhaust',
    'fans', 'Промышленные вентиляторы',
    'Крупногабаритный ременной вытяжной вентилятор 1380×1380 мм для складов, цехов и теплиц.',
    'Промышленный вытяжной вентилятор AIRFAN 1380 с лопастями из нержавеющей стали и автоматическими жалюзи.',
    4850000, 5350000, true, 14, true, false, 'Хит продаж', 4.9, 42,
    '/images/airfan/cat-fan-1380.png', '["/images/airfan/cat-fan-1380.png","/images/airfan/fan-1120.png","/images/airfan/fan-600.png"]'::jsonb,
    '{"airflowM3h":44000,"pressurePa":120,"powerKw":1.1,"voltageV":"380 В / 3~","speedRpm":450,"noiseDb":68,"diameterMm":1270,"protectionClass":"IP55","tempRangeC":"-25…+60 °C","weightKg":68,"dimensionsMm":"1380 × 1380 × 400 мм","housingMaterial":"Оцинкованная сталь 1.2 мм","impellerMaterial":"Нержавеющая сталь Krupp","motorClass":"Класс изоляции F / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-AX-630-4D', 'airfan-ax-630-tyazhelyj-osevoj-ventilyator', 'AIRFAN AX-630 Heavy Duty', 'AX Series',
    'axial', 'Осевые вентиляторы',
    'Мощный фланцевый осевой вентилятор Ø630 мм на 380 В для крупных производств и ангаров.',
    'Тяжёлая фланцевая модель AX-630 Heavy Duty разработана для высоконагруженной общеобменной вентиляции промышленных объектов.',
    '["Текстильные фабрики","Распределительные центры","Строительные площадки","Насосные станции"]'::jsonb,
    '["Трёхфазный двигатель IE3","Регулируемый угол лопастей","Усиленная рама и фланцы","Класс защиты IP55"]'::jsonb,
    5680000, null, true, 9, true, true, 'Новинка', 4.8, 19,
    '/images/axial-fan.svg', '["/images/axial-fan.svg","/images/centrifugal-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":12800,"pressurePa":260,"powerKw":1.5,"voltageV":"380 В / 3~","speedRpm":1450,"noiseDb":69,"diameterMm":630,"protectionClass":"IP55","tempRangeC":"-30…+60 °C","weightKg":38.5,"dimensionsMm":"760 × 760 × 440 мм","housingMaterial":"Сталь 2.5 мм, порошковая эмаль","impellerMaterial":"Усиленный алюминиевый профиль","motorClass":"Класс изоляции F / IE3","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE","AMCA 210"]'::jsonb
    'AF-FAN-1120', 'vytyazhnoj-ventilyator-airfan-1120', 'Вытяжной вентилятор — 1120', 'Industrial Exhaust',
    'fans', 'Промышленные вентиляторы',
    'Квадратный настенный вытяжной вентилятор 1120×1120 мм для складов и цехов.',
    'Сбалансированный промышленный вентилятор 1120×1120 мм из оцинкованной стали с нержавеющими лопастями.',
    3650000, 4100000, true, 20, true, false, 'Популярный', 4.9, 31,
    '/images/airfan/fan-1120.png', '["/images/airfan/fan-1120.png","/images/airfan/cat-fan-1380.png","/images/airfan/fan-600.png"]'::jsonb,
    '{"airflowM3h":32000,"pressurePa":105,"powerKw":0.75,"voltageV":"380 В / 3~","speedRpm":560,"noiseDb":64,"diameterMm":1000,"protectionClass":"IP54","tempRangeC":"-25…+55 °C","weightKg":48,"dimensionsMm":"1120 × 1120 × 360 мм","housingMaterial":"Оцинкованная сталь","impellerMaterial":"Нержавеющая сталь","motorClass":"Класс изоляции F / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-CF-315-HD', 'airfan-cf-315-radialnyj-ventilyator-ulitka', 'AIRFAN CF-315 Radial', 'CF Volute',
    'centrifugal', 'Радиальные (центробежные)',
    'Центробежный вентилятор среднего давления с загнутыми назад лопатками.',
    'Спиральный радиальный вентилятор CF-315 создан для систем с высоким аэродинамическим сопротивлением и аспирации.',
    '["Сварочные посты","Покрасочные камеры","Коммерческие кухни","Системы аспирации"]'::jsonb,
    '["Давление до 780 Па","Низкое энергопотребление","Поворотный корпус (8 позиций)","Двигатель вынесен из потока"]'::jsonb,
    7850000, 8600000, true, 7, true, false, 'B2B Выбор', 5.0, 27,
    '/images/centrifugal-fan.svg', '["/images/centrifugal-fan.svg","/images/industrial-hood.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":5400,"pressurePa":780,"powerKw":2.2,"voltageV":"380 В / 3~","speedRpm":2880,"noiseDb":71,"diameterMm":315,"protectionClass":"IP55","tempRangeC":"-25…+80 °C","weightKg":49,"dimensionsMm":"690 × 540 × 720 мм","housingMaterial":"Углеродистая сталь 3 мм","impellerMaterial":"Нержавеющая сталь AISI 304","motorClass":"Класс изоляции F / IE3","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE","ГОСТ 5976-90"]'::jsonb
    'AF-FAN-600', 'vytyazhnoj-ventilyator-airfan-600', 'Вытяжной вентилятор — 600', 'Industrial Exhaust',
    'fans', 'Промышленные вентиляторы',
    'Компактный вытяжной вентилятор 600×600 мм (220 В) для магазинов, кухонь и мастерских.',
    'Настенный вентилятор AIRFAN 600 на 220 В с прямым приводом и защитной сеткой.',
    1980000, null, true, 26, true, false, '220V', 4.8, 28,
    '/images/airfan/fan-600.png', '["/images/airfan/fan-600.png","/images/airfan/fan-1120.png","/images/airfan/cat-fan-1380.png"]'::jsonb,
    '{"airflowM3h":9500,"pressurePa":90,"powerKw":0.37,"voltageV":"220 В / 1~","speedRpm":1400,"noiseDb":59,"diameterMm":500,"protectionClass":"IP54","tempRangeC":"-20…+55 °C","weightKg":19.5,"dimensionsMm":"600 × 600 × 300 мм","housingMaterial":"Оцинкованная сталь","impellerMaterial":"Нержавеющая сталь","motorClass":"Класс изоляции F / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-CF-500-HP', 'airfan-cf-500-vysokonapornyj-radialnyj', 'AIRFAN CF-500 TurboMax', 'CF Volute',
    'centrifugal', 'Радиальные (центробежные)',
    'Тяжёлый промышленный центробежный вентилятор 7.5 кВт для систем пылеудаления.',
    'Флагманский агрегат CF-500 TurboMax рассчитан на круглосуточные промышленные линии с высокой запылённостью.',
    '["Металлургические заводы","Зернохранилища","Линии упаковки","Циклонные установки"]'::jsonb,
    '["Износостойкое колесо","Двигатель 7.5 кВт IE3","Ревизионный люк","Совместимость с VFD"]'::jsonb,
    18400000, null, true, 3, true, false, 'Высокий напор', 4.9, 11,
    '/images/centrifugal-fan.svg', '["/images/centrifugal-fan.svg","/images/axial-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":16500,"pressurePa":1450,"powerKw":7.5,"voltageV":"380 В / 3~","speedRpm":1470,"noiseDb":78,"diameterMm":500,"protectionClass":"IP55","tempRangeC":"-30…+120 °C","weightKg":142,"dimensionsMm":"1180 × 940 × 1240 мм","housingMaterial":"Усиленная сталь 4 мм","impellerMaterial":"Хладостойкая легированная сталь","motorClass":"Класс изоляции H / IE3","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE","ATEX Ready"]'::jsonb
    'AF-HT-800', 'otopitelnyj-agregat-airfan-800', 'Отопительный агрегат — 800', 'ThermoMax',
    'heaters', 'Отопительные агрегаты',
    'Мощный водяной тепловентилятор 800×800 мм для обогрева цехов, теплиц и ангаров.',
    'Промышленный отопительный агрегат AIRFAN 800 с медно-алюминиевым теплообменником.',
    6450000, 7100000, true, 11, true, false, 'Зимняя серия', 4.9, 19,
    '/images/airfan/heater-800.png', '["/images/airfan/heater-800.png","/images/airfan/cat-heater-510.png"]'::jsonb,
    '{"airflowM3h":8200,"pressurePa":140,"powerKw":0.45,"voltageV":"220 В / 1~","speedRpm":1380,"noiseDb":62,"diameterMm":500,"protectionClass":"IP54","tempRangeC":"+5…+110 °C","weightKg":36,"dimensionsMm":"800 × 800 × 380 мм","housingMaterial":"Алюминиевый профиль + сталь","impellerMaterial":"Усиленная сталь","motorClass":"Класс изоляции F","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-DF-200-SL', 'airfan-df-200-silent-kanalnyj-ventilyator', 'AIRFAN DF-200 SilentLine', 'DF Inline',
    'duct', 'Канальные вентиляторы',
    'Тихий круглый канальный вентилятор Ø200 мм для офисов, клиник и ресторанов.',
    'Компактный канальный вентилятор с пониженным уровнем шума 36 дБА для скрытого монтажа.',
    '["Бизнес-центры","Медицинские клиники","Гостиницы","Вспомогательные помещения"]'::jsonb,
    '["Уровень шума 36 дБА","Монтажный кронштейн","Клеммная коробка IP44","Две скорости работы"]'::jsonb,
    1490000, 1690000, true, 32, true, false, 'Тихий', 4.9, 48,
    '/images/duct-fan.svg', '["/images/duct-fan.svg","/images/industrial-hood.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":1050,"pressurePa":340,"powerKw":0.11,"voltageV":"220 В / 1~","speedRpm":2450,"noiseDb":36,"diameterMm":200,"protectionClass":"IP44","tempRangeC":"-20…+50 °C","weightKg":4.8,"dimensionsMm":"310 × 265 × 265 мм","housingMaterial":"Оцинкованная сталь с шумоизоляцией","impellerMaterial":"Композитный полиамид","motorClass":"Класс изоляции B / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    'AF-HT-510', 'otopitelnyj-agregat-airfan-510', 'Отопительный агрегат — 510', 'ThermoMax',
    'heaters', 'Отопительные агрегаты',
    'Компактный водяной отопительный агрегат с медными трубками и защитным вентилятором.',
    'Компактный водяной тепловентилятор AIRFAN 510 для СТО, цехов и теплиц.',
    4190000, null, true, 15, true, true, 'Медный теплообм.', 5.0, 24,
    '/images/airfan/cat-heater-510.png', '["/images/airfan/cat-heater-510.png","/images/airfan/heater-800.png"]'::jsonb,
    '{"airflowM3h":4800,"pressurePa":110,"powerKw":0.28,"voltageV":"220 В / 1~","speedRpm":1350,"noiseDb":57,"diameterMm":400,"protectionClass":"IP54","tempRangeC":"+5…+110 °C","weightKg":21.5,"dimensionsMm":"510 × 510 × 310 мм","housingMaterial":"Оцинкованная сталь","impellerMaterial":"Металлическая крыльчатка","motorClass":"Класс изоляции F","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-DF-315-PRO', 'airfan-df-315-promyshlennyj-kanalnyj', 'AIRFAN DF-315 DuctPro', 'DF Inline',
    'duct', 'Канальные вентиляторы',
    'Мощный канальный вентилятор Ø315 мм в стальном корпусе с внешним ротором.',
    'Универсальный канальный вентилятор DF-315 DuctPro применяется в приточных и вытяжных сетях коммерческих зданий.',
    '["Торговые площади","Фитнес-клубы","Серверные узлы","Пекарни и кафе"]'::jsonb,
    '["Монтаж под любым углом","Стальной герметичный корпус","Автоперезапуск термореле","Низкая вибрация"]'::jsonb,
    2890000, null, true, 14, false, true, null, 4.8, 22,
    '/images/duct-fan.svg', '["/images/duct-fan.svg","/images/axial-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":1920,"pressurePa":520,"powerKw":0.32,"voltageV":"220 В / 1~","speedRpm":2620,"noiseDb":52,"diameterMm":315,"protectionClass":"IP54","tempRangeC":"-25…+60 °C","weightKg":8.6,"dimensionsMm":"405 × 405 × 290 мм","housingMaterial":"Порошково-окрашенная сталь","impellerMaterial":"Оцинкованная сталь","motorClass":"Класс изоляции F / IE2","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE","ГОСТ"]'::jsonb
    'AF-AURA-SA', 'vozdushnyj-filtr-aura-smart-air', 'Воздушный фильтр AURA SMART AIR', 'Smart Air',
    'filters', 'Воздушные фильтры',
    'Умный настенный очиститель и приточный фильтр воздуха с управлением со смартфона.',
    'AURA SMART AIR — дизайнерская система фильтрации воздуха с Wi-Fi управлением.',
    5290000, 5890000, true, 9, true, true, 'Smart Wi-Fi', 5.0, 17,
    '/images/airfan/aura-smart-air.png', '["/images/airfan/aura-smart-air.png"]'::jsonb,
    '{"airflowM3h":320,"pressurePa":65,"powerKw":0.04,"voltageV":"220 В / 1~","speedRpm":1100,"noiseDb":26,"protectionClass":"IP40","tempRangeC":"+5…+40 °C","weightKg":6.4,"dimensionsMm":"420 × 420 × 165 мм","housingMaterial":"Полимер + текстиль","impellerMaterial":"EC-турбина","motorClass":"Smart EC / A++","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["CE","RoHS"]'::jsonb
  ),
  (
    'AF-RF-450-GR', 'airfan-rf-450-kryshnyj-ventilyator', 'AIRFAN RF-450 SkyRoof', 'RF Roof',
    'roof', 'Крышные вентиляторы',
    'Всепогодный крышный вентилятор горизонтального выброса для ТРЦ и складов.',
    'Серия RF-450 SkyRoof разработана для монтажа на плоские и скатные кровли коммерческих и промышленных зданий.',
    '["ТРЦ","Производственные корпуса","Логистические хабы","Крытые паркинги"]'::jsonb,
    '["Устойчивость к УФ и +65 °C","Защитная сетка","Откидная сервисная крышка","Монтаж на кровельный стакан"]'::jsonb,
    9150000, null, true, 5, true, false, 'Всепогодный', 4.9, 15,
    '/images/roof-fan.svg', '["/images/roof-fan.svg","/images/centrifugal-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":8600,"pressurePa":490,"powerKw":1.85,"voltageV":"380 В / 3~","speedRpm":1410,"noiseDb":64,"diameterMm":450,"protectionClass":"IP55","tempRangeC":"-35…+65 °C","weightKg":62,"dimensionsMm":"880 × 880 × 540 мм","housingMaterial":"Морской алюминий AlMg3","impellerMaterial":"Оцинкованная сталь","motorClass":"Класс изоляции F / IE3","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE","EN 12101-3 Ready"]'::jsonb
    'AF-PAD-7090', 'gofra-ohladitelnye-paneli-7090', 'Гофра охладительные панели (Dual)', 'EvapPad 7090',
    'cooling-pads', 'Гофра охладительные панели',
    'Испарительные сотовые панели (коричневые и зелёные) для охлаждения теплиц и ферм.',
    'Целлюлозные гофрированные панели AIRFAN EvapPad 7090 снижают температуру воздуха на 8–14 °C.',
    480000, null, true, 120, true, false, 'Опт / розница', 4.9, 53,
    '/images/airfan/cat-cooling-pad-1.png', '["/images/airfan/cat-cooling-pad-1.png","/images/airfan/cooling-pad-2.png"]'::jsonb,
    '{"airflowM3h":12000,"pressurePa":45,"powerKw":0,"voltageV":"Без питания","speedRpm":0,"noiseDb":0,"protectionClass":"IP65","tempRangeC":"+5…+55 °C","weightKg":7.5,"dimensionsMm":"1800 × 600 × 150 мм","housingMaterial":"Целлюлоза со смолой","impellerMaterial":"Не применимо","motorClass":"Ячейка 7090","frequencyHz":"—","warrantyMonths":12}'::jsonb,
    '["ISO 9001:2015"]'::jsonb
  ),
  (
    'AF-RF-630-VT', 'airfan-rf-630-vertikalnyj-vybros', 'AIRFAN RF-630 JetRoof', 'RF Roof',
    'roof', 'Крышные вентиляторы',
    'Крышный вентилятор вертикального факельного выброса 14 500 м³/ч.',
    'Высокопроизводительный крышный агрегат с мощным вертикальным выбросом отработанного воздуха.',
    '["Пищевые комбинаты","Химические цеха","Гипермаркеты","Бизнес-центры"]'::jsonb,
    '["Вертикальный выброс","Влагозащита IP55","Высокий КПД","Сервисный выключатель"]'::jsonb,
    14650000, null, false, 0, false, false, 'Под заказ 5 дн.', 4.7, 8,
    '/images/roof-fan.svg', '["/images/roof-fan.svg","/images/industrial-hood.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":14500,"pressurePa":610,"powerKw":3.0,"voltageV":"380 В / 3~","speedRpm":1440,"noiseDb":70,"diameterMm":630,"protectionClass":"IP55","tempRangeC":"-30…+80 °C","weightKg":94,"dimensionsMm":"1120 × 1120 × 680 мм","housingMaterial":"Порошково-окрашенный алюминий","impellerMaterial":"Алюминиевый сплав","motorClass":"Класс изоляции F / IE3","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
    'AF-PAD-150-PRO', 'gofra-ohladitelnye-paneli-promyshlennye', 'Гофра охладительные панели — комплект 150 мм', 'EvapPad 7090',
    'cooling-pads', 'Гофра охладительные панели',
    'Утолщённые 150 мм промышленные панели сотового охлаждения высокой ёмкости.',
    'Усиленный комплект гофрированных испарительных панелей толщиной 150 мм для аграрных и промышленных комплексов.',
    540000, null, true, 85, false, false, null, 4.8, 22,
    '/images/airfan/cooling-pad-2.png', '["/images/airfan/cooling-pad-2.png","/images/airfan/cat-cooling-pad-1.png"]'::jsonb,
    '{"airflowM3h":15000,"pressurePa":52,"powerKw":0,"voltageV":"Без питания","speedRpm":0,"noiseDb":0,"protectionClass":"IP65","tempRangeC":"+5…+60 °C","weightKg":9.2,"dimensionsMm":"2000 × 600 × 150 мм","housingMaterial":"Крафт-целлюлоза","impellerMaterial":"Не применимо","motorClass":"Ячейка 7090 (150 мм)","frequencyHz":"—","warrantyMonths":12}'::jsonb,
    '["ISO 9001:2015"]'::jsonb
  ),
  (
    'AF-EX-4000-KT', 'airfan-ex-4000-vytyazhnaya-ustanovka-horeca', 'AIRFAN EX-4000 KitchenBox', 'EX Acoustics',
    'exhaust', 'Вытяжные установки',
    'Шумоизолированная вытяжная установка для кухонь ресторанов и пищеблоков.',
    'Профессиональная вытяжная станция в сэндвич-корпусе с минеральной изоляцией 50 мм для отвода горячего воздуха до +120 °C.',
    '["Рестораны и отели","Фабрики-кухни","Столовые БЦ","Прачечные"]'::jsonb,
    '["Двигатель вне потока","Встроенный жироуловитель","Звукоизоляция 50 мм","Датчики температуры и давления"]'::jsonb,
    12900000, 14200000, true, 6, true, false, 'Для HoReCa', 5.0, 31,
    '/images/industrial-hood.svg', '["/images/industrial-hood.svg","/images/centrifugal-fan.svg","/images/automation-panel.svg"]'::jsonb,
    '{"airflowM3h":4000,"pressurePa":640,"powerKw":1.5,"voltageV":"380 В / 3~","speedRpm":1450,"noiseDb":49,"protectionClass":"IP54","tempRangeC":"-20…+120 °C","weightKg":78,"dimensionsMm":"780 × 740 × 760 мм","housingMaterial":"Сэндвич-панели, изоляция 50 мм","impellerMaterial":"Нержавеющая сталь AISI 304","motorClass":"Класс изоляции F / IE3","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","HACCP Ready","CE"]'::jsonb
    'AF-BIO-18K', 'bio-ohladitel-airfan-18000', 'Био-охладитель AIRFAN 18 000', 'BioCooler Pro',
    'bio-coolers', 'Био-охладители AIRFAN',
    'Испарительный био-охладитель воздуха 18 000 м³/ч с подачей по воздуховоду.',
    'Экологичное охлаждение без фреона с экономией электроэнергии до 80%.',
    11800000, 12900000, true, 7, true, false, 'Эко-охлаждение', 5.0, 36,
    '/images/airfan/cat-bio-cooler-1.png', '["/images/airfan/cat-bio-cooler-1.png","/images/airfan/bio-cooler-2.png"]'::jsonb,
    '{"airflowM3h":18000,"pressurePa":180,"powerKw":1.1,"voltageV":"220 В / 1~","speedRpm":1400,"noiseDb":65,"protectionClass":"IP54","tempRangeC":"+5…+55 °C","weightKg":62,"dimensionsMm":"1100 × 1100 × 960 мм","housingMaterial":"УФ-стойкий полипропилен","impellerMaterial":"Армированный нейлон","motorClass":"Двигатель / насос IP68","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  ),
  (
    'AF-EX-9000-IND', 'airfan-ex-9000-modulnaya-vytyazhnaya-stanciya', 'AIRFAN EX-9000 CleanFlow', 'EX Acoustics',
    'exhaust', 'Вытяжные установки',
    'Промышленный вытяжной блок с модулем фильтрации G4/F7 и автоматикой.',
    'Комплексная вентиляционная установка с фильтрацией и контроллером Modbus RTU для BMS-интеграции.',
    '["Фармацевтические склады","ЦОД и серверные","Пищевые производства","Медучреждения"]'::jsonb,
    '["Фильтрация G4 + F7","Modbus RTU","Корпус с терморазрывом","Индикация засора фильтров"]'::jsonb,
    24900000, null, true, 2, false, true, 'Премиум', 4.9, 9,
    '/images/industrial-hood.svg', '["/images/industrial-hood.svg","/images/automation-panel.svg","/images/duct-fan.svg"]'::jsonb,
    '{"airflowM3h":9200,"pressurePa":820,"powerKw":4.0,"voltageV":"380 В / 3~","speedRpm":1460,"noiseDb":54,"protectionClass":"IP54","tempRangeC":"-25…+60 °C","weightKg":165,"dimensionsMm":"1420 × 980 × 960 мм","housingMaterial":"Анодированный профиль + сталь RAL 7016","impellerMaterial":"Композитный сплав","motorClass":"EC High-Eff","frequencyHz":"50 Гц","warrantyMonths":36}'::jsonb,
    '["ISO 9001:2015","CE","ERP 2020"]'::jsonb
  ),
  (
    'AF-VFD-4K0-380', 'airfan-vfd-4kw-chastotnyj-preobrazovatel', 'AIRFAN VFD-4.0 Drive', 'ControlTech',
    'automation', 'Автоматика и управление',
    'Частотный преобразователь 4.0 кВт для плавного пуска и экономии энергии до 40%.',
    'Промышленный шкаф частотного регулирования с ПИД-регулятором давления и RS-485.',
    '["Управление вентиляторами","Автоматизация BMS","Модернизация вентсистем","Снижение шума"]'::jsonb,
    '["ПИД-регулятор давления","RS-485 / Modbus RTU","Защита от перегрузки","OLED-дисплей"]'::jsonb,
    4120000, null, true, 16, true, false, 'Экономия до 40%', 4.9, 24,
    '/images/automation-panel.svg', '["/images/automation-panel.svg","/images/industrial-hood.svg","/images/centrifugal-fan.svg"]'::jsonb,
    '{"airflowM3h":0,"pressurePa":0,"powerKw":4.0,"voltageV":"380 В / 3~","speedRpm":0,"noiseDb":28,"protectionClass":"IP54","tempRangeC":"-10…+50 °C","weightKg":7.2,"dimensionsMm":"420 × 310 × 210 мм","housingMaterial":"Металлический шкаф IP54","impellerMaterial":"Не применимо","motorClass":"Выход 0–400 Гц","frequencyHz":"50 / 60 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE","EMC Class C2"]'::jsonb
  ),
  (
    'AF-CTRL-PRO-12', 'airfan-ctrl-pro-shchit-avtomatiki-ventilyacii', 'AIRFAN CTRL-Pro Panel', 'ControlTech',
    'automation', 'Автоматика и управление',
    'Щит управления вентиляцией с недельным таймером, датчиками CO₂ и аварийной логикой.',
    'Готовый к подключению щит автоматики для управления до 4 вентиляционных линий суммарно до 12 кВт.',
    '["Торговые комплексы","Паркинги с датчиками CO","Производственные линии","Склады"]'::jsonb,
    '["До 4 вентиляторов","Вход пожарной сигнализации","Недельное расписание","Промаркированные клеммы"]'::jsonb,
    6350000, null, true, 8, false, false, null, 4.8, 14,
    '/images/automation-panel.svg', '["/images/automation-panel.svg","/images/duct-fan.svg","/images/roof-fan.svg"]'::jsonb,
    '{"airflowM3h":0,"pressurePa":0,"powerKw":12.0,"voltageV":"380 В / 3~","speedRpm":0,"noiseDb":25,"protectionClass":"IP54","tempRangeC":"-15…+50 °C","weightKg":14.5,"dimensionsMm":"600 × 400 × 250 мм","housingMaterial":"Сталь 1.5 мм, EPDM","impellerMaterial":"Не применимо","motorClass":"Modbus RTU / BACnet","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE","IEC 61439"]'::jsonb
    'AF-BIO-23K', 'bio-ohladitel-airfan-promyshlennyj-23000', 'Био-охладитель AIRFAN 23 000 Pro', 'BioCooler Pro',
    'bio-coolers', 'Био-охладители AIRFAN',
    'Тяжёлый промышленный био-охладитель 23 000 м³/ч с верхним выбросом для складов и заводов.',
    'Старшая модель BioCooler Pro с 3-фазным двигателем 1.5 кВт и усиленной площадью испарения.',
    14900000, null, true, 5, true, true, 'Макс. мощность', 4.9, 15,
    '/images/airfan/bio-cooler-2.png', '["/images/airfan/bio-cooler-2.png","/images/airfan/cat-bio-cooler-1.png"]'::jsonb,
    '{"airflowM3h":23000,"pressurePa":210,"powerKw":1.5,"voltageV":"380 В / 3~","speedRpm":1420,"noiseDb":68,"protectionClass":"IP55","tempRangeC":"+5…+60 °C","weightKg":74,"dimensionsMm":"1180 × 1180 × 1040 мм","housingMaterial":"Ударопрочный УФ-пластик","impellerMaterial":"Усиленный композит","motorClass":"Класс изоляции F / IP55","frequencyHz":"50 Гц","warrantyMonths":24}'::jsonb,
    '["ISO 9001:2015","CE"]'::jsonb
  )
on conflict (sku) do nothing;
