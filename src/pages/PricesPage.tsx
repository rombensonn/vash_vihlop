import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { autoRepairJsonLd, breadcrumbJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { ContactsMap } from '../components/Sections/ContactsMap';
import { FinalCTA } from '../components/Sections/FinalCTA';
import { Button } from '../components/UI/Button';
import { LeadForm } from '../components/UI/LeadForm';
import { PriceTable } from '../components/UI/PriceTable';
import { Section } from '../components/UI/Section';
import { priceCategories } from '../data/prices';
import { pageSeo } from '../data/seo';
import { popularServiceSlugs, serviceMap } from '../data/services';
import sectionStyles from '../components/Sections/sections.module.scss';
import pageStyles from './pages.module.scss';

const breadcrumbs = [
  { name: 'Главная', path: '/' },
  { name: 'Цены', path: '/prices' }
];

export const PricesPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.prices} />
      <JsonLd data={[autoRepairJsonLd(), breadcrumbJsonLd(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Цены на ремонт выхлопа и автосервис в Мытищах</h1>
          <p>Цены указаны как «от». Перед ремонтом мастер показывает проблему, объясняет варианты и согласует стоимость.</p>
          <div className={pageStyles.pageActions}>
            <Button href="#price-lead">Уточнить стоимость</Button>
          </div>
        </div>
      </section>
      <Section title="Прайс-лист">
        <PriceTable categories={priceCategories} />
      </Section>
      <Section tone="warm" title="Популярные услуги">
        <div className={sectionStyles.grid + ' ' + sectionStyles.grid3}>
          {popularServiceSlugs.map((slug) => {
            const service = serviceMap.get(slug);
            return service ? (
              <Link className={sectionStyles.plainCard} to={`/services/${service.slug}`} key={service.slug}>
                <h3>{service.title}</h3>
                <p>{service.priceHint}</p>
              </Link>
            ) : null;
          })}
        </div>
      </Section>
      <Section id="price-lead" title="Уточнить стоимость по автомобилю">
        <div className={sectionStyles.formPanel}>
          <LeadForm leadType="Уточнение стоимости" variant="estimate" />
        </div>
      </Section>
      <ContactsMap />
      <FinalCTA />
    </>
  );
};
