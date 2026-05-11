import { business } from './business';

export type SeoConfig = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

export const defaultOgImage = `${business.baseUrl}/images/hero-exhaust-placeholder.svg`;

export const pageSeo = {
  home: {
    title: 'Ремонт выхлопной системы в Мытищах — Ваш Выхлоп',
    description:
      'Ремонт глушителей, замена гофры, катализаторы, сварка выхлопа, диагностика, ТО и шиномонтаж в Мытищах. Рейтинг 5,0, ежедневная работа 10:00–20:00.',
    path: '/'
  },
  prices: {
    title: 'Цены на ремонт выхлопа и автосервис в Мытищах — Ваш Выхлоп',
    description:
      'Цены от на ремонт выхлопной системы, замену гофры, катализаторы, диагностику, масло, кондиционеры и шиномонтаж в Мытищах.',
    path: '/prices'
  },
  works: {
    title: 'Примеры работ по выхлопу в Мытищах — Ваш Выхлоп',
    description:
      'Плейсхолдеры для фото до/после: замена гофры, ремонт трубы, установка насадки, резонатор, нержавейка и сварка кронштейна.',
    path: '/works'
  },
  reviews: {
    title: 'Отзывы о Ваш Выхлоп в Мытищах — рейтинг 5,0',
    description:
      'Обзор смыслов из отзывов: скорость, честные цены, качество сварки, понятные объяснения, вежливость и срочная помощь.',
    path: '/reviews'
  },
  contacts: {
    title: 'Контакты автосервиса Ваш Выхлоп — Мытищи, Осташковское шоссе',
    description:
      'Адрес, телефон, график, WhatsApp и маршрут до автосервиса Ваш Выхлоп: Мытищи, Осташковское шоссе, 1, стр. 10.',
    path: '/contacts'
  },
  privacy: {
    title: 'Политика обработки персональных данных — Ваш Выхлоп',
    description: 'Политика обработки персональных данных сайта автосервиса Ваш Выхлоп.',
    path: '/privacy',
    noIndex: true
  },
  thanks: {
    title: 'Заявка отправлена — Ваш Выхлоп',
    description: 'Спасибо, заявка отправлена. Мы свяжемся с вами и подскажем ближайшее время для осмотра.',
    path: '/thanks',
    noIndex: true
  }
} satisfies Record<string, SeoConfig>;
