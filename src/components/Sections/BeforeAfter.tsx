import { trackEvent } from '../../utils/analytics';
import { Button } from '../UI/Button';
import { Section } from '../UI/Section';
import styles from './sections.module.scss';

const works = [
  {
    title: 'Замена гофры',
    badge: 'часто 30-90 минут',
    problem: 'Выхлоп рычал при разгоне, звук шел снизу и усиливался под нагрузкой.',
    action: 'Нашли место подсекания, вырезали поврежденный участок, подобрали гофру и вварили новую без перекоса.',
    result: 'Машина стала заметно тише, вибрация ушла, посадка трубы осталась ровной.'
  },
  {
    title: 'Вварка вставки из нержавейки',
    badge: 'аккуратный шов',
    problem: 'На трубе появился прогар с коррозией, из-за него был запах и лишний шум.',
    action: 'Удалили слабый металл, подготовили края и поставили вставку с герметичным сварным швом.',
    result: 'Участок снова держит давление, выхлоп не подсекает, внешний вид без грубой заплатки.'
  },
  {
    title: 'Замена резонатора',
    badge: 'ровнее звук',
    problem: 'На скорости появился навязчивый гул, который утомлял в салоне.',
    action: 'Подобрали резонатор под задачу, проверили крепления и установили с правильной геометрией.',
    result: 'Звук стал спокойнее и ровнее, без лишнего гула на постоянной скорости.'
  },
  {
    title: 'Установка насадок',
    badge: 'визуальный тюнинг',
    problem: 'Задняя часть выглядела неаккуратно, насадки стояли неровно или отсутствовали.',
    action: 'Подобрали форму, выставили симметрию и закрепили насадки так, чтобы они не задевали бампер.',
    result: 'Выхлоп выглядит собранно, аккуратно и не выбивается из линии автомобиля.'
  },
  {
    title: 'Ремонт крепления глушителя',
    badge: 'без стука',
    problem: 'Глушитель гремел на неровностях, крепление ослабло или оторвалось.',
    action: 'Восстановили кронштейн, проверили подвесы и положение элемента относительно кузова.',
    result: 'Глушитель держится ровно, не стучит и не цепляет соседние элементы.'
  },
  {
    title: 'Работа с катализатором',
    badge: 'после диагностики',
    problem: 'Горел Check Engine, пропала тяга, появились сомнения по состоянию катализатора.',
    action: 'Провели диагностику, объяснили варианты и согласовали решение с учетом состояния автомобиля.',
    result: 'Клиент получил понятную причину ошибки и план дальнейших работ без навязывания лишнего.'
  }
];

export const BeforeAfter = () => {
  return (
    <Section id="works" tone="warm" eyebrow="Работы и результаты" title="Что меняется после ремонта">
      <div className={styles.grid + ' ' + styles.grid3}>
        {works.map((work, index) => (
          <article className={styles.workCard} key={work.title} style={{ animationDelay: `${index * 70}ms` }}>
            <div className={styles.workCardTop}>
              <span className={styles.workBadge}>{work.badge}</span>
              <span className={styles.workNumber}>0{index + 1}</span>
            </div>
            <h3>{work.title}</h3>
            <div className={styles.workMeta}>
              <p><span>Проблема</span>{work.problem}</p>
              <p><span>Что сделали</span>{work.action}</p>
              <p className={styles.workResult}><span>Результат</span>{work.result}</p>
            </div>
            <Button href="#lead" variant="dark" onClick={() => trackEvent('service_card_click', { service: work.title })}>
              Хочу так же
            </Button>
          </article>
        ))}
      </div>
    </Section>
  );
};
