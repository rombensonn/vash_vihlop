import type { PriceCategory } from '../../data/prices';
import { trackEvent } from '../../utils/analytics';
import styles from './ui.module.scss';

export const PriceTable = ({ categories }: { categories: PriceCategory[] }) => {
  return (
    <div className={styles.priceWrap}>
      {categories.map((category) => (
        <div className={styles.priceCategory} key={category.title}>
          <h3>{category.title}</h3>
          <table className={styles.priceTable}>
            <tbody>
              {category.items.map((item) => (
                <tr key={item.name}>
                  <td>
                    {item.name}
                    {item.note && <p className={styles.helper}>{item.note}</p>}
                  </td>
                  <td>
                    <a href="#lead" onClick={() => trackEvent('price_click', { item: item.name })}>
                      {item.price}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};
