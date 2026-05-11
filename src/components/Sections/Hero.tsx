import { business } from '../../data/business';
import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import styles from './sections.module.scss';

export const Hero = () => {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroInner}>
        <div className={styles.heroContent}>
          <h1 id="hero-title">Ремонт и тюнинг выхлопа в Мытищах — быстро, честно и с понятной ценой</h1>
          <p className={styles.heroLead}>
            Диагностика, замена гофры, ремонт глушителя, катализаторы, сварка, насадки, ТО, кондиционеры и шиномонтаж на Осташковском шоссе.
          </p>
          <div className={styles.chips} aria-label="Факты о сервисе">
            <span className={styles.chip}>Рейтинг {business.rating} на Яндекс Картах</span>
            <span className={styles.chip}>{business.ratingCount} оценок</span>
            <span className={styles.chip}>{business.award}</span>
            <span className={styles.chip}>{business.schedule}</span>
            <span className={styles.chip}>Запись день в день при наличии окна</span>
          </div>
          <div className={styles.heroActions}>
            <Button href="#lead">Записаться на диагностику</Button>
            <Button href={business.whatsapp} target="_blank" rel="noreferrer" variant="secondary" onClick={() => trackEvent('whatsapp_click', { place: 'hero' })}>
              Узнать стоимость в WhatsApp
            </Button>
          </div>
          <p className={styles.microcopy}>Опишите проблему, марку авто и удобное время — администратор подскажет ближайшее окно.</p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <strong>30–90</strong>
              <span>минут занимают многие работы по выхлопу после осмотра</span>
            </div>
            <div className={styles.stat}>
              <strong>до</strong>
              <span>начала ремонта показываем проблему и согласуем стоимость</span>
            </div>
            <div className={styles.stat}>
              <strong>рядом</strong>
              <span>Мытищи, Осташковское шоссе, 1, стр. 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
