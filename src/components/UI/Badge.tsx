import type { ReactNode } from 'react';
import styles from './ui.module.scss';

export const Badge = ({ children }: { children: ReactNode }) => {
  return <span className={styles.badge}>{children}</span>;
};
