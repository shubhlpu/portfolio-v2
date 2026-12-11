import { stack } from '@/content/site';
import s from './Stack.module.css';

export function Stack() {
  return (
    <section id="stack" className="section sectionRaised">
      <div className="container">
        <header className="sectionHead">
          <h2 className="sectionTitle">Stack</h2>
          <p className="sectionIntro">What I have shipped production work with.</p>
        </header>

        <dl className={s.list}>
          {stack.map((group) => (
            <div key={group.area} className={s.group}>
              <dt>{group.area}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
