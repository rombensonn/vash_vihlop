import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '../../utils/analytics';
import { submitLead } from '../../utils/lead';
import { Button } from './Button';
import styles from './ui.module.scss';

const problems = [
  'громкий выхлоп',
  'запах',
  'гофра',
  'катализатор',
  'глушитель',
  'резонатор',
  'подвеска',
  'диагностика',
  'масло / жидкости',
  'кондиционер',
  'шиномонтаж',
  'другое'
];

const contactMethods = ['звонок', 'WhatsApp', 'Telegram'];

export const QuizForm = () => {
  const navigate = useNavigate();
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [values, setValues] = useState({
    problem: 'громкий выхлоп',
    car_model: '',
    car_year: '',
    preferred_time: '',
    name: '',
    phone: '',
    comment: '',
    contact_method: 'звонок',
    company: '',
    consent_personal_data: false,
    consent_privacy: false
  });

  const update = (field: keyof typeof values, value: string | boolean) => {
    if (!started) {
      setStarted(true);
      trackEvent('quiz_start');
    }
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    if (values.company) {
      setStatus('success');
      setMessage('Заявка отправлена.');
      return;
    }

    try {
      await submitLead({
        lead_type: 'Мини-квиз для расчёта',
        name: values.name,
        phone: values.phone,
        car_model: values.car_model,
        car_year: values.car_year,
        service: values.problem,
        problem: values.comment || values.problem,
        preferred_time: values.preferred_time,
        contact_method: values.contact_method,
        consent_personal_data: values.consent_personal_data,
        consent_privacy: values.consent_privacy
      });
      trackEvent('quiz_submit', { service: values.problem });
      trackEvent('lead_submit', { lead_type: 'quiz', service: values.problem });
      setStatus('success');
      setMessage('Заявка отправлена. Мы свяжемся с вами и подскажем ближайшее время для осмотра.');
      window.setTimeout(() => navigate('/thanks'), 700);
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Не удалось отправить заявку.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-label="Мини-квиз для расчёта стоимости">
      <div className={styles.hiddenField} aria-hidden="true">
        <label htmlFor="quiz-company">Компания</label>
        <input id="quiz-company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(event) => update('company', event.target.value)} />
      </div>

      <div className={styles.field}>
        <label htmlFor="quiz-problem">Что беспокоит?</label>
        <select id="quiz-problem" value={values.problem} onChange={(event) => update('problem', event.target.value)}>
          {problems.map((problem) => (
            <option key={problem}>{problem}</option>
          ))}
        </select>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="quiz-car">Марка и модель авто</label>
          <input id="quiz-car" value={values.car_model} onChange={(event) => update('car_model', event.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="quiz-year">Год выпуска</label>
          <input id="quiz-year" inputMode="numeric" value={values.car_year} onChange={(event) => update('car_year', event.target.value)} />
        </div>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="quiz-time">Когда удобно приехать</label>
          <input id="quiz-time" placeholder="Сегодня, завтра, после 18:00" value={values.preferred_time} onChange={(event) => update('preferred_time', event.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="quiz-name">Имя</label>
          <input id="quiz-name" autoComplete="name" value={values.name} onChange={(event) => update('name', event.target.value)} />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="quiz-phone">Телефон *</label>
        <input
          id="quiz-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          placeholder="+7 (___) ___-__-__"
          value={values.phone}
          onChange={(event) => update('phone', event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="quiz-comment">Комментарий</label>
        <textarea id="quiz-comment" value={values.comment} onChange={(event) => update('comment', event.target.value)} />
      </div>

      <fieldset className={styles.radioGroup}>
        <legend className={styles.legend}>Способ связи</legend>
        {contactMethods.map((method) => (
          <label className={styles.radioOption} key={method}>
            <input type="radio" name="quiz_contact_method" value={method} checked={values.contact_method === method} onChange={(event) => update('contact_method', event.target.value)} />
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
        {status === 'loading' ? 'Отправляем...' : 'Получить расчёт'}
      </Button>
      <div aria-live="polite">
        {status === 'success' && <p className={styles.success}>{message}</p>}
        {status === 'error' && <p className={styles.error}>{message}</p>}
      </div>
    </form>
  );
};
