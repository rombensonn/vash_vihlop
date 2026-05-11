import { Link } from 'react-router-dom';
import styles from './seo.module.scss';

export type Breadcrumb = {
  name: string;
  path: string;
};

export const Breadcrumbs = ({ items }: { items: Breadcrumb[] }) => {
  return (
    <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
      <div className={styles.inner}>
        <ol className={styles.list}>
          {items.map((item, index) => (
            <li key={item.path}>
              {index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link to={item.path}>{item.name}</Link>}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};
