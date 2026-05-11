import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { autoRepairJsonLd, breadcrumbJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { ReviewsInsights } from '../components/Sections/ReviewsInsights';
import { FinalCTA } from '../components/Sections/FinalCTA';
import { Section } from '../components/UI/Section';
import { brandsMentioned, reviewThemes } from '../data/reviewsSummary';
import { pageSeo } from '../data/seo';
import sectionStyles from '../components/Sections/sections.module.scss';
import pageStyles from './pages.module.scss';

const breadcrumbs = [
  { name: 'Главная', path: '/' },
  { name: 'Отзывы', path: '/reviews' }
];

export const ReviewsPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.reviews} />
      <JsonLd data={[autoRepairJsonLd(), breadcrumbJsonLd(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Отзывы о «Ваш Выхлоп» в Мытищах</h1>
          <p>Мы не копируем отзывы на сайт. Ниже — обобщённые смыслы, которые клиенты часто отмечают в Яндекс Картах.</p>
        </div>
      </section>
      <ReviewsInsights />
      <Section tone="warm" title="Что чаще всего повторяется в отзывах">
        <div className={sectionStyles.grid + ' ' + sectionStyles.grid3}>
          {reviewThemes.map((theme) => (
            <article className={sectionStyles.plainCard} key={theme}>
              <h3>{theme}</h3>
              <p>Этот смысл регулярно встречается в оценках клиентов и помогает понять, чего ожидать от визита.</p>
            </article>
          ))}
        </div>
      </Section>
      <Section title="С какими марками приезжали по отзывам">
        <div className={sectionStyles.trustChips}>
          {brandsMentioned.map((brand) => (
            <span className={sectionStyles.chip} style={{ color: '#192028', background: '#fff', borderColor: '#d8dee6' }} key={brand}>
              {brand}
            </span>
          ))}
        </div>
      </Section>
      <FinalCTA />
    </>
  );
};
