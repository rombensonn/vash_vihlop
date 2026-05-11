import { Link } from 'react-router-dom';
import { trackEvent } from '../../utils/analytics';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

const pains = [
  { title: 'Машина рычит или стала громче', text: 'Ищем подсекание, прогар, трещину, проблему с гофрой, резонатором или глушителем.', href: '/services/remont-vyhlopnoy-sistemy' },
  { title: 'Запах выхлопа в салоне', text: 'Проверяем герметичность выхлопной системы и устраняем источник запаха.', href: '/services/remont-vyhlopnoy-sistemy' },
  { title: 'Прогорела труба или глушитель', text: 'Сварка, вварка вставок, ремонт креплений и восстановление элементов.', href: '/services/argonnaya-svarka' },
  { title: 'Порвалась гофра', text: 'Подбор, замена, сварка и аккуратная установка с проверкой герметичности.', href: '/services/zamena-gofry-glushitelya' },
  { title: 'Ошибка по катализатору', text: 'Диагностика, проверка состояния и варианты решения после осмотра.', href: '/services/katalizator' },
  { title: 'Нужна сварка или аргон', text: 'Кронштейны, нержавейка, насадки, трубы и нестандартные элементы.', href: '/services/argonnaya-svarka' },
  { title: 'Хочется настроить звук выхлопа', text: 'Подбираем банки, резонаторы и насадки под желаемый звук без лишнего гула.', href: '/services/glushitel-i-rezonator' },
  { title: 'Нужна диагностика перед ремонтом', text: 'Проверяем ошибки, подвеску и ходовую, чтобы не менять детали наугад.', href: '/services/diagnostika-avto' },
  { title: 'Нужно срочно перед поездкой', text: 'При наличии окна принимаем день в день и быстро смотрим автомобиль.', href: '#lead' },
  { title: 'Сезонная замена шин', text: 'Шиномонтаж по записи, стоимость зависит от радиуса и объёма работ.', href: '/services/shinomontazh' }
];

export const PainSolutions = () => {
  return (
    <Section
      id="problems"
      eyebrow="С какими проблемами приезжают"
      title="Рычит, пахнет, гремит или пропала тяга — начнём с понятной диагностики"
      text="Вы не обязаны знать название детали. Достаточно описать симптом, а мастер покажет причину на автомобиле."
    >
      <div className={styles.grid + ' ' + styles.grid4}>
        {pains.map((pain) => {
          const content = (
            <>
              <h3>{pain.title}</h3>
              <p>{pain.text}</p>
            </>
          );

          return pain.href.startsWith('/') ? (
            <Link className={styles.painCard} to={pain.href} key={pain.title} onClick={() => trackEvent('service_card_click', { service: pain.href })}>
              {content}
            </Link>
          ) : (
            <a className={styles.painCard} href={pain.href} key={pain.title}>
              {content}
            </a>
          );
        })}
      </div>
    </Section>
  );
};
