import { Link, Navigate, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { autoRepairJsonLd, breadcrumbJsonLd, faqJsonLd, JsonLd, serviceJsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { FAQ } from '../components/Sections/FAQ';
import { ContactsMap } from '../components/Sections/ContactsMap';
import { FinalCTA } from '../components/Sections/FinalCTA';
import { Button } from '../components/UI/Button';
import { LeadForm } from '../components/UI/LeadForm';
import { Section } from '../components/UI/Section';
import { business } from '../data/business';
import type { FaqItem } from '../data/faq';
import { serviceMap } from '../data/services';
import { trackEvent } from '../utils/analytics';
import sectionStyles from '../components/Sections/sections.module.scss';
import pageStyles from './pages.module.scss';

const buildServiceFaq = (serviceTitle: string): FaqItem[] => [
  {
    question: `Можно ли заранее узнать цену на ${serviceTitle.toLowerCase()}?`,
    answer: 'По телефону или в WhatsApp дадим ориентир. Точная стоимость зависит от автомобиля, доступа к детали и объёма работ, поэтому финальную цену согласуем после осмотра.'
  },
  {
    question: 'Можно приехать день в день?',
    answer: 'Да, если есть свободное окно. Лучше позвонить или написать заранее, чтобы администратор проверил ближайшее время.'
  },
  {
    question: 'Вы показываете проблему перед ремонтом?',
    answer: 'Да. Мастер показывает причину, объясняет варианты и согласует стоимость до начала работ.'
  }
];

export const ServicePage = () => {
  const { slug } = useParams();
  const service = slug ? serviceMap.get(slug) : undefined;

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const path = `/services/${service.slug}`;
  const breadcrumbs = [
    { name: 'Главная', path: '/' },
    { name: 'Услуги', path: '/#services' },
    { name: service.title, path }
  ];
  const serviceFaq = buildServiceFaq(service.title);

  return (
    <>
      <SeoHelmet title={service.metaTitle} description={service.metaDescription} path={path} />
      <JsonLd data={[autoRepairJsonLd(), serviceJsonLd(service), faqJsonLd(serviceFaq), breadcrumbJsonLd(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero} aria-labelledby="service-title">
        <div className={pageStyles.pageHeroInner}>
          <h1 id="service-title">{service.h1}</h1>
          <p>{service.description}</p>
          <div className={pageStyles.pageActions}>
            <Button href="#service-lead">Записаться</Button>
            <Button href={business.whatsapp} target="_blank" rel="noreferrer" variant="secondary" onClick={() => trackEvent('whatsapp_click', { place: `service_${service.slug}` })}>
              Написать в WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <Section title="Когда стоит приехать" text={`Ориентир по цене: ${service.priceHint}. Итоговая стоимость зависит от сложности и объёма работ.`}>
        <div className={sectionStyles.grid + ' ' + sectionStyles.grid3}>
          {service.symptoms.map((item) => (
            <article className={sectionStyles.plainCard} key={item}>
              <h3>{item}</h3>
              <p>Проверим причину на автомобиле и объясним, что можно сделать.</p>
            </article>
          ))}
        </div>
        {service.caution && <p className={pageStyles.seoNote}>{service.caution}</p>}
      </Section>

      <Section tone="warm" title="Что делаем">
        <div className={sectionStyles.grid + ' ' + sectionStyles.grid3}>
          {service.works.map((item) => (
            <article className={sectionStyles.plainCard} key={item}>
              <h3>{item}</h3>
              <p>Работы выполняются после диагностики и согласования стоимости.</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Что получает клиент">
        <div className={sectionStyles.grid + ' ' + sectionStyles.grid3}>
          {service.results.map((item) => (
            <article className={sectionStyles.plainCard} key={item}>
              <h3>{item}</h3>
              <p>Без лишнего давления: показываем проблему и обсуждаем варианты.</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="service-lead" tone="warm" title="Записаться или уточнить стоимость">
        <div className={sectionStyles.split}>
          <div className={sectionStyles.formPanel}>
            <h3>{service.title}</h3>
            <LeadForm leadType={`Страница услуги: ${service.title}`} variant="estimate" defaultService={service.title} />
          </div>
          <div className={sectionStyles.plainCard}>
            <h3>Смежные услуги</h3>
            <p>Если причина окажется не в этом узле, мастер покажет, что связано с проблемой.</p>
            <ul>
              {service.related.map((relatedSlug) => {
                const related = serviceMap.get(relatedSlug);
                return related ? (
                  <li key={related.slug}>
                    <Link to={`/services/${related.slug}`}>{related.title}</Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </Section>

      <FAQ items={serviceFaq} />
      <ContactsMap />
      <FinalCTA />
    </>
  );
};
