import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

const works = [
  ['Замена гофры', 'Выхлоп рычал при разгоне.', 'Подобрали гофру, вырезали поврежденный участок, вварили новую.', 'Тише работа и ровная посадка без перекоса.'],
  ['Вварка вставки из нержавейки', 'Прогорела труба на участке с коррозией.', 'Вырезали слабое место и поставили вставку.', 'Герметичный участок и аккуратный шов.'],
  ['Замена резонатора', 'Появился сильный гул на скорости.', 'Подобрали резонатор и установили с проверкой креплений.', 'Звук стал ровнее и спокойнее.'],
  ['Установка насадок', 'Хотелось аккуратнее оформить заднюю часть.', 'Подобрали насадки и выставили симметрию.', 'Выхлоп выглядит аккуратнее.'],
  ['Ремонт крепления глушителя', 'Глушитель гремел на неровностях.', 'Восстановили крепление и проверили подвесы.', 'Элемент держится ровно и не стучит.'],
  ['Работа с катализатором', 'Ошибка и потеря тяги.', 'Провели диагностику и согласовали вариант решения.', 'Понятная причина и дальнейший план работ.']
];

export const BeforeAfter = () => {
  return (
    <Section id="works" tone="warm" eyebrow="Работы до/после" title="Места под реальные фото работ сервиса">
      <div className={styles.grid + ' ' + styles.grid3}>
        {works.map(([title, problem, action, result]) => (
          <article className={styles.workCard} key={title}>
            <img src="/images/exhaust-before-after-placeholder.svg" alt={`${title}: место для фото до и после`} loading="lazy" width="760" height="420" />
            <h3>{title}</h3>
            <div className={styles.workMeta}>
              <p><span>Проблема</span>{problem}</p>
              <p><span>Что сделали</span>{action}</p>
              <p><span>Результат</span>{result}</p>
            </div>
            <Button href="#lead" variant="dark" onClick={() => trackEvent('service_card_click', { service: title })}>
              Хочу так же
            </Button>
          </article>
        ))}
      </div>
    </Section>
  );
};
