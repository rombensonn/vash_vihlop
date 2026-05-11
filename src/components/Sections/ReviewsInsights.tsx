import { business } from '../../data/business';
import { reviewInsights } from '../../data/reviewsSummary';
import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const ReviewsInsights = () => {
  return (
    <Section id="reviews" eyebrow="Отзывы в цифрах и смыслах" title="Клиенты чаще всего отмечают скорость, честность и сварку">
      <div className={styles.reviewsShowcase}>
        <div className={styles.reviewsRibbon} aria-hidden="true" />
        <div className={styles.reviewsStats}>
          <div className={styles.statBox}><strong>{business.rating}</strong><span>рейтинг</span></div>
          <div className={styles.statBox}><strong>{business.ratingCount}</strong><span>оценок</span></div>
          <div className={styles.statBox}><strong>{business.reviewCount}</strong><span>отзывов</span></div>
          <div className={styles.statBox}><strong>100%</strong><span>положительно по темам: ремонт, персонал, ожидание, сварка</span></div>
        </div>
        <div className={styles.reviewsGrid}>
          {reviewInsights.map((item, index) => (
            <article className={styles.reviewCard} key={item.title} style={{ animationDelay: `${index * 70}ms` }}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.heroActions}>
        <Button href={business.mapUrl} target="_blank" rel="noreferrer" variant="dark" onClick={() => trackEvent('map_click', { place: 'reviews' })}>
          Смотреть отзывы на Яндекс Картах
        </Button>
      </div>
    </Section>
  );
};
