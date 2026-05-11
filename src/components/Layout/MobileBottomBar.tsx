import { useState } from 'react';
import { business } from '../../data/business';
import { trackEvent } from '../../utils/analytics';
import { LeadForm } from '../UI/LeadForm';
import { Modal } from '../UI/Modal';
import styles from './layout.module.scss';

export const MobileBottomBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className={styles.mobileBar} aria-label="Быстрые действия">
        <a href={business.phoneHref} onClick={() => trackEvent('phone_click', { place: 'mobile_bar' })}>
          Позвонить
        </a>
        <a href={business.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', { place: 'mobile_bar' })}>
          WhatsApp
        </a>
        <button type="button" onClick={() => setIsOpen(true)}>
          Записаться
        </button>
      </div>
      <Modal title="Записаться на диагностику" isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <LeadForm leadType="Запись из мобильной панели" variant="diagnostic" />
      </Modal>
    </>
  );
};
