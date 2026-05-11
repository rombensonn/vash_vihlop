import { useState } from 'react';
import { Link } from 'react-router-dom';
import { business, navLinks } from '../../data/business';
import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import { LeadForm } from '../UI/LeadForm';
import { Modal } from '../UI/Modal';
import styles from './layout.module.scss';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#main">
        Перейти к содержимому
      </a>
      <div className={styles.headerInner}>
        <Link className={styles.brand} to="/" aria-label="На главную страницу Ваш Выхлоп">
          <span className={styles.brandMark}>ВВ</span>
          <span>{business.name}</span>
        </Link>
        <nav className={styles.nav} aria-label="Основная навигация">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <a className={styles.phone} href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'header' })}>
            {business.phone}
          </a>
          <Button type="button" onClick={() => setIsOpen(true)}>
            Записаться
          </Button>
        </div>
      </div>
      <Modal title="Записаться на диагностику" isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <LeadForm leadType="Запись из шапки" variant="diagnostic" />
      </Modal>
    </header>
  );
};
