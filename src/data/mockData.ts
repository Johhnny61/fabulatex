/**
 * Карта файла:
 * - categories, seasons, gsmOptions, moqOptions, colors
 * - factoryStats, workflowSteps, products
 * - garmentTypes, fabricOptions, sizeCharts
 */

import type {
  Category,
  ColorOption,
  FabricOption,
  FactoryStat,
  GarmentType,
  GsmOption,
  MoqOption,
  Product,
  SeasonOption,
  SizeCharts,
  WorkflowStep,
} from '../types';

export const categories: Category[] = [
  { id: 'hoodies', label: 'Худи', icon: 'hoodie' },
  { id: 'tshirts', label: 'Футболки', icon: 'tshirt' },
  { id: 'pants', label: 'Брюки', icon: 'pants' },
];

export const seasons: SeasonOption[] = [
  { id: 'all', label: 'Все сезоны' },
  { id: 'ss', label: 'Весна-Лето' },
  { id: 'fw', label: 'Осень-Зима' },
  { id: 'all-season', label: 'Всесезон' },
];

export const gsmOptions: GsmOption[] = [
  { id: 'all', label: 'Любая плотность', range: [0, 999] },
  { id: 'light', label: 'Лёгкая (140–180 г/м²)', range: [140, 180] },
  { id: 'medium', label: 'Средняя (200–280 г/м²)', range: [200, 280] },
  { id: 'heavy', label: 'Плотная (300–400 г/м²)', range: [300, 400] },
];

export const moqOptions: MoqOption[] = [
  { id: 'all', label: 'Любой MOQ', max: 9999 },
  { id: '100', label: 'от 100 шт', max: 100 },
  { id: '200', label: 'от 200 шт', max: 200 },
  { id: '500', label: 'от 500 шт', max: 500 },
];

export const colors: ColorOption[] = [
  { id: 'black', label: 'Чёрный', hex: '#1A1A1A' },
  { id: 'white', label: 'Белый', hex: '#F5F5F0' },
  { id: 'sage', label: 'Шалфей', hex: '#8B9A7D' },
  { id: 'rose', label: 'Пыльная роза', hex: '#C4A4A4' },
  { id: 'lavender', label: 'Лаванда', hex: '#B8B0C8' },
  { id: 'navy', label: 'Тёмно-синий', hex: '#2C3E50' },
  { id: 'beige', label: 'Бежевый', hex: '#D4C5B0' },
  { id: 'graphite', label: 'Графит', hex: '#4A4A4A' },
];

export const factoryStats: FactoryStat[] = [
  { value: 50000, suffix: '+', label: 'единиц/месяц', prefix: '' },
  { value: 300, suffix: '+', label: 'активных брендов', prefix: '' },
  { value: 100, suffix: ' шт', label: 'MOQ', prefix: '' },
  { value: 10, suffix: ' лет', label: 'опыта', prefix: '' },
  { value: 98, suffix: '%', label: 'качество QC', prefix: '' },
];

export const workflowSteps: WorkflowStep[] = [
  { id: 1, title: 'Дизайн и лекала', description: 'Разработка лекал, градация размеров, утверждение образца', icon: 'pen-tool' },
  { id: 2, title: 'Закупка ткани', description: 'Прямые поставки с фабрик Турции, Китая и Узбекистана', icon: 'layers' },
  { id: 3, title: 'Пошив', description: 'Автоматизированный раскрой и контролируемый конвейер', icon: 'scissors' },
  { id: 4, title: 'Контроль качества', description: 'Многоступенчатая проверка каждой партии перед отгрузкой', icon: 'shield-check' },
  { id: 5, title: 'Логистика на СНГ', description: 'Доставка на склады Ozon, Wildberries и ваши хабы', icon: 'truck' },
];

export const products: Product[] = [
  {
    id: 'ft-hoodie-01', name: 'Худи Premium Loopback', category: 'hoodies', season: 'fw', gsm: 320, moq: 100,
    wholesalePrice: 890, currency: '₽', colors: ['black', 'sage', 'beige', 'graphite'], sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    composition: '80% хлопок петельчатый футер, 20% полиэстер',
    description: 'Премиальное худи с петельчатым футером внутри. Идеально для маркетплейсов премиум-сегмента.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop',
    badge: 'Хит продаж', leadTime: '14–21 день',
  },
  {
    id: 'ft-hoodie-02', name: 'Худи Oversize French Terry', category: 'hoodies', season: 'all-season', gsm: 280, moq: 150,
    wholesalePrice: 750, currency: '₽', colors: ['black', 'white', 'lavender', 'rose'], sizes: ['S', 'M', 'L', 'XL'],
    composition: '95% хлопок футер, 5% эластан', description: 'Оверсайз крой с усиленными швами. Французский футер премиум-класса.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1503342390428-4d435baf1f22?w=600&h=800&fit=crop',
    badge: 'Новинка', leadTime: '12–18 дней',
  },
  {
    id: 'ft-tshirt-01', name: 'Футболка Basic Organic', category: 'tshirts', season: 'ss', gsm: 180, moq: 100,
    wholesalePrice: 320, currency: '₽', colors: ['white', 'black', 'sage', 'navy', 'beige'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    composition: '100% органический хлопок, пенье', description: 'Базовая футболка из органического хлопка. Стабильное качество для массовых заказов.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop',
    badge: null, leadTime: '7–10 дней',
  },
  {
    id: 'ft-tshirt-02', name: 'Футболка Heavyweight Box Fit', category: 'tshirts', season: 'all-season', gsm: 240, moq: 200,
    wholesalePrice: 450, currency: '₽', colors: ['black', 'graphite', 'white', 'sage'], sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    composition: '100% хлопок, плотный трикотаж 240 г/м²', description: 'Плотная футболка в стиле streetwear. Двойной оверлок, усиленная горловина.',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
    badge: 'Премиум', leadTime: '10–14 дней',
  },
  {
    id: 'ft-pants-01', name: 'Брюки Wide Leg Cotton', category: 'pants', season: 'all-season', gsm: 260, moq: 150,
    wholesalePrice: 680, currency: '₽', colors: ['black', 'beige', 'sage', 'navy'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    composition: '97% хлопок саржа, 3% эластан', description: 'Широкие брюки с высокой посадкой. Мягкая саржа, идеальная посадка.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1473966968600-fa801b869a0a?w=600&h=800&fit=crop',
    badge: null, leadTime: '14–18 дней',
  },
  {
    id: 'ft-pants-02', name: 'Джоггеры Tech Fleece', category: 'pants', season: 'fw', gsm: 300, moq: 200,
    wholesalePrice: 820, currency: '₽', colors: ['black', 'graphite', 'sage'], sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    composition: '70% хлопок, 30% полиэстер tech fleece', description: 'Технологичный флис с анатомическим кроем. Карманы на молнии, эластичный пояс.',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop',
    badge: 'Хит продаж', leadTime: '16–22 дня',
  },
  {
    id: 'ft-hoodie-03', name: 'Худи Zip-Up Premium', category: 'hoodies', season: 'fw', gsm: 340, moq: 100,
    wholesalePrice: 1050, currency: '₽', colors: ['black', 'navy', 'beige'], sizes: ['S', 'M', 'L', 'XL'],
    composition: '85% хлопок, 15% полиэстер, YKK молния', description: 'Худи на молнии с премиальной фурнитурой YKK. Двойной капюшон.',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop',
    badge: 'Премиум', leadTime: '18–24 дня',
  },
  {
    id: 'ft-tshirt-03', name: 'Лонгслив Ribbed', category: 'tshirts', season: 'fw', gsm: 200, moq: 100,
    wholesalePrice: 520, currency: '₽', colors: ['black', 'white', 'rose', 'lavender'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    composition: '95% хлопок рибана, 5% эластан', description: 'Лонгслив из рибаны с облегающим кроем. Идеален для layering.',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1503342390428-4d435baf1f22?w=600&h=800&fit=crop',
    badge: 'Новинка', leadTime: '10–14 дней',
  },
];

export const garmentTypes: GarmentType[] = [
  { id: 'tshirt', label: 'Футболка', basePrice: 280 },
  { id: 'longsleeve', label: 'Лонгслив', basePrice: 420 },
  { id: 'hoodie', label: 'Худи', basePrice: 750 },
  { id: 'pants', label: 'Брюки', basePrice: 580 },
  { id: 'dress', label: 'Платье', basePrice: 650 },
  { id: 'jacket', label: 'Куртка', basePrice: 1200 },
  { id: 'other', label: 'Другое', basePrice: 0 },
];

export const fabricOptions: FabricOption[] = [
  { id: 'cotton-light', label: 'Хлопок лёгкий (160 г/м²)', multiplier: 1.0 },
  { id: 'cotton-heavy', label: 'Хлопок плотный (240 г/м²)', multiplier: 1.25 },
  { id: 'french-terry', label: 'Футер французский (280 г/м²)', multiplier: 1.4 },
  { id: 'fleece', label: 'Флис tech (300 г/м²)', multiplier: 1.55 },
  { id: 'organic', label: 'Органический хлопок', multiplier: 1.35 },
  { id: 'blend', label: 'Хлопок + полиэстер', multiplier: 1.15 },
  { id: 'other', label: 'Другое', multiplier: 1.0 },
];

export const sizeCharts: SizeCharts = {
  hoodies: {
    headers: ['Размер', 'Грудь', 'Длина', 'Рукав'],
    rows: [
      ['XS', '96 см', '62 см', '58 см'], ['S', '100 см', '64 см', '60 см'],
      ['M', '104 см', '66 см', '62 см'], ['L', '110 см', '68 см', '64 см'],
      ['XL', '116 см', '70 см', '66 см'], ['XXL', '122 см', '72 см', '68 см'],
    ],
  },
  tshirts: {
    headers: ['Размер', 'Грудь', 'Длина', 'Плечо'],
    rows: [
      ['XS', '88 см', '60 см', '40 см'], ['S', '92 см', '62 см', '42 см'],
      ['M', '96 см', '64 см', '44 см'], ['L', '102 см', '66 см', '46 см'],
      ['XL', '108 см', '68 см', '48 см'], ['XXL', '114 см', '70 см', '50 см'],
    ],
  },
  pants: {
    headers: ['Размер', 'Талия', 'Бедро', 'Длина'],
    rows: [
      ['XS', '64 см', '92 см', '98 см'], ['S', '68 см', '96 см', '100 см'],
      ['M', '72 см', '100 см', '102 см'], ['L', '78 см', '106 см', '104 см'],
      ['XL', '84 см', '112 см', '106 см'], ['XXL', '90 см', '118 см', '108 см'],
    ],
  },
};
