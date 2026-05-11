import { business } from '../../data/business';
import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import styles from './sections.module.scss';

export const FinalCTA = () => {
  return (
    <section className={styles.finalCta} aria-labelledby="final-cta-title">
      <div className={styles.finalCtaBox}>
        <div>
          <h2 id="final-cta-title">Не ждите, пока выхлоп отвалится окончательно</h2>
          <p>Напишите, что случилось с машиной. Подскажем, когда можно подъехать, и сориентируем по диагностике и возможным работам.</p>
        </div>
        <div className={styles.finalActions}>
          <Button href={business.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', { place: 'final_cta' })}>
            Написать в WhatsApp
          </Button>
          <Button href={business.phoneHref} variant="secondary" onClick={() => trackEvent('phone_click', { place: 'final_cta' })}>
            Позвонить
          </Button>
          <Button href="#lead" variant="ghost">
            Оставить заявку
          </Button>
        </div>
      </div>
    </section>
  );
};
