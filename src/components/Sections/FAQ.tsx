import type { FaqItem } from '../../data/faq';
import { homeFaq } from '../../data/faq';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

export const FAQ = ({ items = homeFaq }: { items?: FaqItem[] }) => {
  return (
    <Section id="faq" title="FAQ" text="Короткие ответы на вопросы, которые чаще всего возникают перед записью.">
      <div className={styles.faqList}>
        {items.map((item) => (
          <details className={styles.faqItem} key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
};
