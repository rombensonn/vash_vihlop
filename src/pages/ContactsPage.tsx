import { Breadcrumbs } from '../components/SEO/Breadcrumbs';
import { autoRepairJsonLd, breadcrumbJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { ContactsMap } from '../components/Sections/ContactsMap';
import { FinalCTA } from '../components/Sections/FinalCTA';
import { LeadForm } from '../components/UI/LeadForm';
import { Section } from '../components/UI/Section';
import { pageSeo } from '../data/seo';
import sectionStyles from '../components/Sections/sections.module.scss';
import pageStyles from './pages.module.scss';

const breadcrumbs = [
  { name: 'Главная', path: '/' },
  { name: 'Контакты', path: '/contacts' }
];

export const ContactsPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.contacts} />
      <JsonLd data={[autoRepairJsonLd(), breadcrumbJsonLd(breadcrumbs)]} />
      <Breadcrumbs items={breadcrumbs} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Контакты автосервиса «Ваш Выхлоп»</h1>
          <p>Мытищи, Осташковское шоссе, 1, стр. 10. Работаем ежедневно с 10:00 до 20:00.</p>
        </div>
      </section>
      <ContactsMap />
      <Section title="Записаться на диагностику">
        <div className={sectionStyles.formPanel}>
          <LeadForm leadType="Заявка со страницы контактов" variant="diagnostic" />
        </div>
      </Section>
      <FinalCTA />
    </>
  );
};
