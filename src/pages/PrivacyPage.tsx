import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { breadcrumbJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { business } from '../data/business';
import { pageSeo } from '../data/seo';
import pageStyles from './pages.module.scss';

const breadcrumbs = [
  { name: 'Главная', path: '/' },
  { name: 'Политика обработки данных', path: '/privacy' }
];

export const PrivacyPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.privacy} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Политика обработки персональных данных</h1>
          <p>Документ описывает, какие данные передаются через формы сайта и как они используются для связи с клиентом.</p>
        </div>
      </section>
      <section className={pageStyles.contentBand}>
        <div className={pageStyles.contentInner}>
          <div className={pageStyles.textBlock}>
            <h2>1. Какие данные обрабатываются</h2>
            <p>Через формы сайта могут передаваться имя, телефон, марка и модель автомобиля, год выпуска, описание проблемы, удобное время визита, выбранный способ связи, страница заявки и UTM-метки.</p>
            <h2>2. Цель обработки</h2>
            <p>Данные используются для обработки заявки, связи с клиентом, уточнения симптомов автомобиля, записи на диагностику и подготовки ориентировочной стоимости работ.</p>
            <h2>3. Хранение и передача</h2>
            <p>Заявки сохраняются в защищённом CSV-файле на сервере сайта и могут отправляться на email администратора или в Telegram, если это настроено владельцем сайта.</p>
            <h2>4. Контакты</h2>
            <p>По вопросам обработки данных можно обратиться в {business.name}: {business.phone}, {business.shortAddress}.</p>
            <h2>5. Согласие</h2>
            <p>Отправляя форму, пользователь подтверждает согласие на обработку указанных данных для обратной связи по заявке.</p>
          </div>
        </div>
      </section>
    </>
  );
};
