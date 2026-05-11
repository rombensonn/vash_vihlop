export const business = {
  name: 'Ваш Выхлоп',
  legalName: 'Автосервис «Ваш Выхлоп»',
  city: 'Мытищи',
  address: 'Московская область, Мытищи, Осташковское шоссе, 1, стр. 10',
  shortAddress: 'Мытищи, Осташковское ш., 1, стр. 10',
  phone: '+7 (903) 565-63-63',
  phoneHref: 'tel:+79035656363',
  whatsapp: 'https://wa.me/79035656363?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%B2%20%C2%AB%D0%92%D0%B0%D1%88%20%D0%92%D1%8B%D1%85%D0%BB%D0%BE%D0%BF%C2%BB.',
  mapUrl: 'https://yandex.com/maps/-/CPcTrZyi',
  mapEmbedUrl: 'https://yandex.ru/map-widget/v1/?ll=37.675648%2C55.898150&mode=search&oid=6157825268&ol=biz&z=16',
  schedule: 'Ежедневно 10:00–20:00',
  openingHours: 'Mo-Su 10:00-20:00',
  rating: '5,0',
  ratingValue: 5.0,
  ratingCount: 115,
  reviewCount: 99,
  award: 'Хорошее место 2026',
  baseUrl: 'https://rombensonn.github.io/vash_vihlop',
  emailPlaceholder: 'admin@example.com',
  areaServed: ['Мытищи', 'Медведково', 'Бабушкинская', 'Северное Медведково', 'Московская область'],
  payments: ['карта', 'СБП', 'QR-код', 'банковский перевод', 'наличные'],
  amenities: ['парковка', 'Wi-Fi', 'туалет', 'предварительная запись']
} as const;

export const navLinks = [
  { label: 'Услуги', href: '/#services' },
  { label: 'Цены', href: '/prices' },
  { label: 'Работы', href: '/works' },
  { label: 'Отзывы', href: '/reviews' },
  { label: 'Контакты', href: '/contacts' }
];
