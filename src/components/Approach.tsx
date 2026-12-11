import { approach } from '@/content/site';
import s from './Approach.module.css';

export function Approach() {
  return (
    <section id="approach" className="section sectionRaised">
      <div className="container">
        <header className="sectionHead">
          <h2 className="sectionTitle">How I work</h2>
        </header>

        <ul className={s.list}>
          {approach.map((item) => (
            <li key={item.title}>
              <h3 className={s.title}>{item.title}</h3>
              <p className={s.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
