import { lazy, Suspense } from 'react';
import { autoRepairJsonLd, faqJsonLd, JsonLd } from '../components/SEO/JsonLd';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { Hero } from '../components/Sections/Hero';
import { PainSolutions } from '../components/Sections/PainSolutions';
import { PopularServices } from '../components/Sections/PopularServices';
import { ServicesGrid } from '../components/Sections/ServicesGrid';
import { TrustBar } from '../components/Sections/TrustBar';
import { WhyUs } from '../components/Sections/WhyUs';
import { WorkProcess } from '../components/Sections/WorkProcess';
import { LeadForm } from '../components/UI/LeadForm';
import { QuizForm } from '../components/UI/QuizForm';
import { Section } from '../components/UI/Section';
import { homeFaq } from '../data/faq';
import { pageSeo } from '../data/seo';
import styles from '../components/Sections/sections.module.scss';

const PricePreview = lazy(() => import('../components/Sections/PricePreview').then((module) => ({ default: module.PricePreview })));
const ReviewsInsights = lazy(() => import('../components/Sections/ReviewsInsights').then((module) => ({ default: module.ReviewsInsights })));
const BeforeAfter = lazy(() => import('../components/Sections/BeforeAfter').then((module) => ({ default: module.BeforeAfter })));
const FAQ = lazy(() => import('../components/Sections/FAQ').then((module) => ({ default: module.FAQ })));
const ContactsMap = lazy(() => import('../components/Sections/ContactsMap').then((module) => ({ default: module.ContactsMap })));
const FinalCTA = lazy(() => import('../components/Sections/FinalCTA').then((module) => ({ default: module.FinalCTA })));

export const HomePage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.home} />
      <JsonLd data={[autoRepairJsonLd(), faqJsonLd(homeFaq)]} />
      <Hero />
      <TrustBar />
      <PainSolutions />
      <PopularServices />
      <WhyUs />
      <WorkProcess />
      <Section id="lead" tone="warm" eyebrow="Мини-квиз для расчёта" title="Опишите симптом — подскажем, с чего начать">
        <div className={styles.split}>
          <div className={styles.plainCard}>
            <h3>Что помогает быстрее оценить работу</h3>
            <p>Марка и модель авто, год выпуска, симптом и удобное время. Если есть фото или видео, отправьте их в WhatsApp после заявки.</p>
            <div className={styles.imageFrame} style={{ marginTop: 18 }}>
              <img src="/images/repair-placeholder.svg" alt="Плейсхолдер фото ремонта выхлопной системы" loading="lazy" width="680" height="420" />
            </div>
          </div>
          <div className={styles.formPanel}>
            <h3>Расчёт и запись</h3>
            <QuizForm />
          </div>
        </div>
      </Section>
      <Suspense fallback={null}>
        <PricePreview />
        <ReviewsInsights />
        <BeforeAfter />
        <FAQ />
        <ContactsMap />
        <Section title="Быстрая заявка" text="Можно коротко написать симптом: рычит, пахнет, гремит, пропала тяга, нужна гофра или диагностика.">
          <div className={styles.formPanel}>
            <LeadForm leadType="Быстрая заявка с главной" variant="quick" />
          </div>
        </Section>
        <FinalCTA />
      </Suspense>
    </>
  );
};
