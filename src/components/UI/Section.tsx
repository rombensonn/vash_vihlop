import type { ReactNode } from 'react';
import styles from './ui.module.scss';

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  tone?: 'default' | 'dark' | 'warm';
  children: ReactNode;
};

export const Section = ({ id, eyebrow, title, text, tone = 'default', children }: SectionProps) => {
  const toneClass = tone === 'dark' ? styles.sectionDark : tone === 'warm' ? styles.sectionWarm : '';

  return (
    <section id={id} className={[styles.section, toneClass].filter(Boolean).join(' ')}>
      <div className={styles.sectionInner}>
        {(eyebrow || title || text) && (
          <div className={styles.sectionHeading}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {title && <h2 className={styles.sectionTitle}>{title}</h2>}
            {text && <p className={styles.sectionText}>{text}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
