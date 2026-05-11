import { Link } from 'react-router-dom';
import { business } from '../../data/business';
import { popularServiceSlugs, serviceMap } from '../../data/services';
import { trackEvent } from '../../utils/analytics';
import styles from './layout.module.scss';

export const Footer = () => {
  const popular = popularServiceSlugs.map((slug) => serviceMap.get(slug)).filter(Boolean);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <h2>{business.name}</h2>
          <p>
            Ремонт выхлопных систем, сварочные работы, катализаторы, диагностика, обслуживание, кондиционеры и шиномонтаж в Мытищах.
          </p>
          <p>
            Рейтинг {business.rating} на Яндекс Картах, {business.ratingCount} оценок, {business.award}.
          </p>
        </div>
        <div>
          <h3>Популярные услуги</h3>
          <ul>
            {popular.map((service) => (
              <li key={service!.slug}>
                <Link to={`/services/${service!.slug}`}>{service!.navLabel}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Контакты</h3>
          <ul>
            <li>{business.shortAddress}</li>
            <li>
              <a href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'footer' })}>
                {business.phone}
              </a>
            </li>
            <li>{business.schedule}</li>
            <li>Оплата: {business.payments.join(', ')}</li>
            <li>
              <a href={business.mapUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('map_click', { place: 'footer' })}>
                Открыть Яндекс.Карты
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} {business.name}</span>
        <span>NAP: {business.name}, {business.shortAddress}, {business.phone}, {business.schedule}</span>
        <Link to="/privacy">Политика обработки данных</Link>
      </div>
    </footer>
  );
};
