import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '../../utils/analytics';
import { submitLead } from '../../utils/lead';
import { Button } from './Button';
import styles from './ui.module.scss';

type LeadFormVariant = 'quick' | 'estimate' | 'diagnostic' | 'tire';

type LeadFormProps = {
  leadType?: string;
  variant?: LeadFormVariant;
  defaultService?: string;
  redirectToThanks?: boolean;
};

const contactMethods = ['звонок', 'WhatsApp', 'Telegram'];

const initialState = {
  name: '',
  phone: '',
  car_model: '',
  car_year: '',
  service: '',
  problem: '',
  preferred_time: '',
  contact_method: 'звонок',
  wheel_radius: '',
  disk_type: '',
  tire_work: '',
  company: '',
  consent_personal_data: false,
  consent_privacy: false
};

export const LeadForm = ({ leadType = 'Быстрая заявка', variant = 'quick', defaultService = '', redirectToThanks = true }: LeadFormProps) => {
  const navigate = useNavigate();
  const [values, setValues] = useState({ ...initialState, service: defaultService });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const serviceLabel = useMemo(() => {
    if (variant !== 'tire') {
      return values.service;
    }

    return ['Шиномонтаж', values.wheel_radius, values.disk_type, values.tire_work].filter(Boolean).join(' / ');
  }, [variant, values.disk_type, values.service, values.tire_work, values.wheel_radius]);

  const update = (field: keyof typeof values, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    if (values.company) {
      setStatus('success');
      setMessage('Спасибо, заявка отправлена.');
      return;
    }

    try {
      await submitLead({
        lead_type: leadType,
        name: values.name,
        phone: values.phone,
        car_model: values.car_model,
        car_year: values.car_year,
        service: serviceLabel,
        problem: variant === 'tire' ? `Шиномонтаж: ${values.problem || 'уточнить при звонке'}` : values.problem,
        preferred_time: values.preferred_time,
        contact_method: values.contact_method,
        consent_personal_data: values.consent_personal_data,
        consent_privacy: values.consent_privacy
      });
      trackEvent('lead_submit', { lead_type: leadType, service: serviceLabel || defaultService });
      setStatus('success');
      setMessage('Спасибо, заявка отправлена. Мы свяжемся с вами, уточним проблему и подскажем ближайшее время для осмотра.');
      setValues({ ...initialState, service: defaultService });

      if (redirectToThanks) {
        window.setTimeout(() => navigate('/thanks'), 700);
      }
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Не удалось отправить заявку.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-label={leadType}>
      <div className={styles.hiddenField} aria-hidden="true">
        <label htmlFor={`${leadType}-company`}>Компания</label>
        <input id={`${leadType}-company`} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(event) => update('company', event.target.value)} />
      </div>

      <div className={styles.formGrid}>
        {(variant === 'quick' || variant === 'diagnostic' || variant === 'tire') && (
          <div className={styles.field}>
            <label htmlFor={`${leadType}-name`}>Имя</label>
            <input id={`${leadType}-name`} name="name" autoComplete="name" value={values.name} onChange={(event) => update('name', event.target.value)} />
          </div>
        )}

        <div className={styles.field}>
          <label htmlFor={`${leadType}-phone`}>Телефон *</label>
          <input
            id={`${leadType}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            inputMode="tel"
            placeholder="+7 (___) ___-__-__"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
          />
        </div>
      </div>

      {variant === 'estimate' && (
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-service`}>Услуга</label>
            <input id={`${leadType}-service`} name="service" value={values.service} onChange={(event) => update('service', event.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-car`}>Марка и модель авто</label>
            <input id={`${leadType}-car`} name="car_model" autoComplete="off" value={values.car_model} onChange={(event) => update('car_model', event.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-year`}>Год выпуска</label>
            <input id={`${leadType}-year`} name="car_year" inputMode="numeric" value={values.car_year} onChange={(event) => update('car_year', event.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-time`}>Когда удобно приехать</label>
            <input id={`${leadType}-time`} name="preferred_time" value={values.preferred_time} onChange={(event) => update('preferred_time', event.target.value)} />
          </div>
        </div>
      )}

      {variant === 'diagnostic' && (
        <div className={styles.field}>
          <label htmlFor={`${leadType}-time`}>Дата / время</label>
          <input id={`${leadType}-time`} name="preferred_time" placeholder="Например: сегодня после 16:00" value={values.preferred_time} onChange={(event) => update('preferred_time', event.target.value)} />
        </div>
      )}

      {variant === 'tire' && (
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-radius`}>Радиус колёс</label>
            <input id={`${leadType}-radius`} name="wheel_radius" placeholder="Например: R16" value={values.wheel_radius} onChange={(event) => update('wheel_radius', event.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-disk`}>Тип дисков</label>
            <select id={`${leadType}-disk`} name="disk_type" value={values.disk_type} onChange={(event) => update('disk_type', event.target.value)}>
              <option value="">Выберите</option>
              <option>штампованные</option>
              <option>литые</option>
              <option>не знаю</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-work`}>Что нужно</label>
            <select id={`${leadType}-work`} name="tire_work" value={values.tire_work} onChange={(event) => update('tire_work', event.target.value)}>
              <option value="">Выберите</option>
              <option>сезонная замена</option>
              <option>балансировка</option>
              <option>ремонт колеса</option>
              <option>другое</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${leadType}-car`}>Автомобиль</label>
            <input id={`${leadType}-car`} name="car_model" value={values.car_model} onChange={(event) => update('car_model', event.target.value)} />
          </div>
        </div>
      )}

      {(variant === 'quick' || variant === 'estimate' || variant === 'diagnostic' || variant === 'tire') && (
        <div className={styles.field}>
          <label htmlFor={`${leadType}-problem`}>{variant === 'quick' ? 'Что случилось?' : 'Комментарий'}</label>
          <textarea
            id={`${leadType}-problem`}
            name="problem"
            placeholder="Например: рычит при разгоне, пахнет выхлопом, нужна гофра, горит Check Engine"
            value={values.problem}
            onChange={(event) => update('problem', event.target.value)}
          />
        </div>
      )}

      <fieldset className={styles.radioGroup}>
        <legend className={styles.legend}>Способ связи</legend>
        {contactMethods.map((method) => (
          <label className={styles.radioOption} key={method}>
            <input type="radio" name="contact_method" value={method} checked={values.contact_method === method} onChange={(event) => update('contact_method', event.target.value)} />
            <span>{method}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.consentList}>
        <label className={styles.consentOption}>
          <input
            type="checkbox"
            name="consent_personal_data"
            required
            checked={values.consent_personal_data}
            onChange={(event) => update('consent_personal_data', event.target.checked)}
          />
          <span>Даю согласие на обработку персональных данных для обработки моей заявки и обратной связи.</span>
        </label>
        <label className={styles.consentOption}>
          <input
            type="checkbox"
            name="consent_privacy"
            required
            checked={values.consent_privacy}
            onChange={(event) => update('consent_privacy', event.target.checked)}
          />
          <span>Подтверждаю, что ознакомлен(а) с Политикой обработки персональных данных.</span>
        </label>
      </div>

      <Button type="submit" full disabled={status === 'loading'}>
        {status === 'loading' ? 'Отправляем...' : 'Отправить заявку'}
      </Button>
      <div aria-live="polite">
        {status === 'success' && <p className={styles.success}>{message}</p>}
        {status === 'error' && <p className={styles.error}>{message}</p>}
      </div>
    </form>
  );
};
