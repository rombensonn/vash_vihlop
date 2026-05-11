import { business } from '../../data/business';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const TrustBar = () => {
  const items = [
    'Сначала диагностика, потом ремонт',
    'Показываем проблему на автомобиле',
    'Не меняем то, что ещё живое',
    `Оплата: ${business.payments.join(', ')}`,
    `Удобства: ${business.amenities.join(', ')}`
  ];

  return (
    <Section title="Автосервис без сюрпризов после ремонта" text="Главный принцип простой: мастер показывает причину, объясняет варианты и согласует стоимость до начала работ.">
      <div className={styles.grid + ' ' + styles.grid3}>
        {items.map((item) => (
          <div className={styles.plainCard} key={item}>
            <h3>{item}</h3>
            <p>Понятно до начала работы, что делаем, почему и сколько это будет стоить.</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
