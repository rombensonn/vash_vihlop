import { Link } from 'react-router-dom';
import { SeoHelmet } from '../components/SEO/SeoHelmet';
import { Button } from '../components/UI/Button';
import { business } from '../data/business';
import { pageSeo } from '../data/seo';
import { trackEvent } from '../utils/analytics';
import pageStyles from './pages.module.scss';

export const ThanksPage = () => {
  return (
    <>
      <SeoHelmet {...pageSeo.thanks} />
      <section className={pageStyles.pageHero}>
        <div className={pageStyles.pageHeroInner}>
          <h1>Спасибо, заявка отправлена</h1>
          <p>Мы свяжемся с вами, уточним проблему и подскажем ближайшее время для осмотра. Если вопрос срочный, можно сразу позвонить или написать в WhatsApp.</p>
          <div className={pageStyles.pageActions}>
            <Button href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'thanks' })}>
              Позвонить
            </Button>
            <Button href={business.whatsapp} target="_blank" rel="noreferrer" variant="secondary" onClick={() => trackEvent('whatsapp_click', { place: 'thanks' })}>
              WhatsApp
            </Button>
            <Button href="/" variant="ghost">
              На главную
            </Button>
          </div>
          <p>
            <Link to="/prices">Посмотреть цены</Link> или <Link to="/contacts">открыть контакты</Link>.
          </p>
        </div>
      </section>
    </>
  );
};
