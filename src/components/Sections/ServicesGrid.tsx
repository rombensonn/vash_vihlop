import { popularServiceSlugs, serviceMap } from '../../data/services';
import { Section } from '../UI/Section';
import { ServiceCard } from '../UI/ServiceCard';
import styles from './sections.module.scss';

export const ServicesGrid = () => {
  const popular = popularServiceSlugs.map((slug) => serviceMap.get(slug)).filter(Boolean);

  return (
    <Section id="services" eyebrow="Услуги" title="Основные направления" text="Выхлопные системы — профильная работа сервиса, но базовое обслуживание тоже можно сделать здесь же.">
      <div className={styles.grid + ' ' + styles.grid3}>
        {popular.map((service) => (
          <ServiceCard service={service!} key={service!.slug} />
        ))}
      </div>
    </Section>
  );
};
