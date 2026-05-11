import { business } from '../../data/business';
import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const ContactsMap = () => {
  return (
    <Section id="contacts" tone="warm" title="Контакты" text="Находимся в Мытищах, Осташковское шоссе, 1, стр. 10. Удобно для водителей из Мытищ, Медведково, Бабушкинской, Северного Медведково и ближайших районов.">
      <div className={styles.split}>
        <div className={styles.contactCard}>
          <h3>{business.name}</h3>
          <p>{business.address}</p>
          <p>{business.schedule}</p>
          <p>Телефон: <a href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'contacts' })}>{business.phone}</a></p>
          <div className={styles.heroActions}>
            <Button href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'contacts_button' })}>
              Позвонить
            </Button>
            <Button href={business.whatsapp} target="_blank" rel="noreferrer" variant="secondary" onClick={() => trackEvent('whatsapp_click', { place: 'contacts' })}>
              WhatsApp
            </Button>
            <Button href={business.mapUrl} target="_blank" rel="noreferrer" variant="dark" onClick={() => trackEvent('map_click', { place: 'contacts' })}>
              Построить маршрут
            </Button>
          </div>
        </div>
        <div className={styles.mapBox}>
          <iframe
            className={styles.mapFrame}
            src={business.mapEmbedUrl}
            title="Яндекс Карты: Ваш Выхлоп, Мытищи, Осташковское шоссе, 1, стр. 10"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
};
