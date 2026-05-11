import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { autoRepairJsonLd, breadcrumbJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { BeforeAfter } from '../components/Sections/BeforeAfter';
import { FinalCTA } from '../components/Sections/FinalCTA';
import { pageSeo } from '../data/seo';
import pageStyles from './pages.module.scss';

const breadcrumbs = [
  { name: 'Главная', path: '/' },
  { name: 'Работы', path: '/works' }
];

export const WorksPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.works} />
      <JsonLd data={[autoRepairJsonLd(), breadcrumbJsonLd(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Примеры результатов по выхлопу</h1>
          <p>Без чужих фотографий и случайных картинок: коротко показываем, с какой проблемой приезжают, что делает мастер и какой результат получает владелец автомобиля.</p>
        </div>
      </section>
      <BeforeAfter />
      <FinalCTA />
    </>
  );
};
