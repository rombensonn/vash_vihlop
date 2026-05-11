import { Link } from 'react-router-dom';
import { popularPrices } from '../../data/prices';
import { trackEvent } from '../../utils/analytics';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const PopularServices = () => {
  return (
    <Section id="popular" tone="warm" eyebrow="Популярные работы" title="Частые работы и ориентиры по цене">
      <div className={styles.priceGrid}>
        {popularPrices.map((item) => (
          <article className={styles.priceCard} key={item.name}>
            <h3>{item.name}</h3>
            <strong>{item.price}</strong>
            <Link to={item.href} onClick={() => trackEvent('price_click', { item: item.name })}>
              Подробнее
            </Link>
          </article>
        ))}
      </div>
      <p className="sr-only">Цены указаны как ориентир.</p>
      <p className={styles.microcopy}>
        Точная стоимость зависит от автомобиля, доступа к детали и объёма работ. Перед ремонтом согласуем цену.
      </p>
    </Section>
  );
};
