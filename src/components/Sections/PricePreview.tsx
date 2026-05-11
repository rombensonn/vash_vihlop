import { priceCategories } from '../../data/prices';
import { PriceTable } from '../UI/PriceTable';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const PricePreview = () => {
  return (
    <Section id="prices" title="Цены" text="Все цены указаны как «от». Итоговая стоимость зависит от сложности, доступа к детали, состояния крепежа и объёма работ.">
      <PriceTable categories={priceCategories} />
      <p className={styles.microcopy}>
        По шиномонтажу стоимость зависит от радиуса, типа дисков и объёма работ. Уточните цену при записи.
      </p>
    </Section>
  );
};
