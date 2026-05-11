export type PriceItem = {
  name: string;
  price: string;
  note?: string;
};

export type PriceCategory = {
  title: string;
  items: PriceItem[];
};

export const priceCategories: PriceCategory[] = [
  {
    title: 'ДВС',
    items: [
      { name: 'Замена воздушного фильтра', price: 'от 500 ₽' },
      { name: 'Замена приводного ремня', price: 'от 2 000 ₽' },
      { name: 'Замена прокладки клапанной крышки', price: 'от 2 500 ₽' },
      { name: 'Замена свечей', price: 'от 1 000 ₽' },
      { name: 'Замена стартера', price: 'от 3 000 ₽' },
      { name: 'Замена генератора', price: 'от 3 000 ₽' }
    ]
  },
  {
    title: 'Подвеска',
    items: [
      { name: 'Замена ступичного подшипника', price: 'от 2 000 ₽' },
      { name: 'Замена стойки стабилизатора', price: 'от 1 000 ₽' },
      { name: 'Замена втулки стабилизатора', price: 'от 1 000 ₽' },
      { name: 'Замена заднего амортизатора', price: 'от 1 500 ₽' },
      { name: 'Замена переднего амортизатора', price: 'от 3 000 ₽' },
      { name: 'Диагностика подвески', price: 'от 1 000 ₽' }
    ]
  },
  {
    title: 'Выхлопная система',
    items: [
      { name: 'Ремонт выхлопной системы', price: 'от 1 000 ₽' },
      { name: 'Замена гофры глушителя', price: 'от 5 000 ₽' },
      { name: 'Замена резонатора', price: 'от 4 000 ₽' },
      { name: 'Резонатор универсальный, нержавеющая сталь', price: 'от 6 000 ₽' },
      { name: 'Глушитель универсальный, нержавеющая сталь', price: 'от 8 000 ₽' },
      { name: 'Установка насадки', price: 'от 1 500 ₽' },
      { name: 'Насадка глушителя собственного производства, нержавеющая сталь', price: 'от 2 500 ₽' },
      { name: 'Сварочные работы', price: 'от 1 000 ₽' },
      { name: 'Сварка аргоном', price: 'от 1 500 ₽' }
    ]
  },
  {
    title: 'Катализаторы и прошивка',
    items: [
      { name: 'Катализатор универсальный', price: 'от 8 000 ₽' },
      { name: 'Катализатор универсальный магистральный', price: 'от 10 000 ₽' },
      { name: 'Установка пламегасителя', price: 'от 8 000 ₽' },
      { name: 'Прошивка Евро-2, бензин', price: 'от 7 000 ₽', note: 'после диагностики и согласования' },
      { name: 'Прошивка Евро-2, дизель', price: 'от 10 000 ₽', note: 'после диагностики и согласования' },
      { name: 'Чип-тюнинг бензин', price: 'от 7 000 ₽', note: 'с учетом состояния автомобиля' }
    ]
  },
  {
    title: 'Жидкости и обслуживание',
    items: [
      { name: 'Замена масла в двигателе без снятия защиты', price: 'от 1 200 ₽' },
      { name: 'Замена тормозной жидкости', price: 'от 2 500 ₽' },
      { name: 'Замена антифриза', price: 'от 1 500 ₽' },
      { name: 'Замена салонного фильтра', price: 'от 500 ₽' }
    ]
  },
  {
    title: 'Диагностика и электрика',
    items: [
      { name: 'Компьютерная диагностика бензиновых и дизельных авто', price: 'от 2 500 ₽' },
      { name: 'Автоэлектрика', price: 'от 1 500 ₽' }
    ]
  },
  {
    title: 'Кондиционер',
    items: [{ name: 'Заправка кондиционера', price: 'от 3 000 ₽' }]
  },
  {
    title: 'Шиномонтаж',
    items: [
      {
        name: 'Шиномонтаж',
        price: 'после уточнения',
        note: 'стоимость зависит от радиуса, типа дисков и объёма работ'
      }
    ]
  }
];

export const popularPrices = [
  { name: 'Замена гофры глушителя', price: 'от 5 000 ₽', href: '/services/zamena-gofry-glushitelya' },
  { name: 'Ремонт / сварка выхлопной системы', price: 'от 1 000 ₽', href: '/services/remont-vyhlopnoy-sistemy' },
  { name: 'Установка пламегасителя', price: 'от 8 000 ₽', href: '/services/katalizator' },
  { name: 'Катализатор универсальный', price: 'от 8 000 ₽', href: '/services/katalizator' },
  { name: 'Глушитель универсальный из нержавейки', price: 'от 8 000 ₽', href: '/services/glushitel-i-rezonator' },
  { name: 'Резонатор универсальный из нержавейки', price: 'от 6 000 ₽', href: '/services/glushitel-i-rezonator' },
  { name: 'Установка насадки глушителя', price: 'от 1 500 ₽', href: '/services/glushitel-i-rezonator' },
  { name: 'Компьютерная диагностика', price: 'от 2 500 ₽', href: '/services/diagnostika-avto' },
  { name: 'Диагностика подвески', price: 'от 1 000 ₽', href: '/services/diagnostika-avto' },
  { name: 'Замена масла', price: 'от 1 200 ₽', href: '/services/zamena-masla-i-zhidkostey' },
  { name: 'Заправка кондиционера', price: 'от 3 000 ₽', href: '/services/zapravka-konditsionerov' },
  { name: 'Шиномонтаж', price: 'после уточнения', href: '/services/shinomontazh' }
];
