import { Link } from 'react-router-dom';
import type { Service } from '../../data/services';
import { trackEvent } from '../../utils/analytics';
import styles from './ui.module.scss';

export const ServiceCard = ({ service }: { service: Service }) => {
  return (
    <Link
      className={styles.cardLink}
      to={`/services/${service.slug}`}
      onClick={() => trackEvent('service_card_click', { service: service.slug })}
    >
      <span className={styles.cardKicker}>{service.priceHint}</span>
      <div>
        <h3 className={styles.cardTitle}>{service.title}</h3>
        <p className={styles.cardText}>{service.short}</p>
      </div>
      <span className={styles.cardFooter}>Подробнее</span>
    </Link>
  );
};
