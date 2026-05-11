import { Section } from '../UI/Section';
import styles from './sections.module.scss';

const steps = [
  'Вы звоните или пишете в WhatsApp.',
  'Коротко описываете проблему и автомобиль.',
  'Приезжаете на диагностику.',
  'Мастер показывает причину и варианты решения.',
  'Согласуем стоимость.',
  'Выполняем ремонт.',
  'Вы проверяете результат и забираете автомобиль.'
];

export const WorkProcess = () => {
  return (
    <Section eyebrow="Как проходит ремонт" title="Сначала причина и цена, потом работы">
      <div className={styles.grid + ' ' + styles.grid4}>
        {steps.map((step, index) => (
          <article className={styles.processCard} key={step}>
            <span className={styles.stepNumber}>{index + 1}</span>
            <h3>{step}</h3>
            <p>{index === 3 ? 'Можно выбрать решение по бюджету, срокам и желаемому результату.' : 'Каждый этап понятен до следующего шага.'}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};
