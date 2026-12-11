import { results, type ResultRow } from '@/content/site';
import s from './Results.module.css';

function Change({ row }: { row: ResultRow }) {
  if (row.from && row.to) {
    return (
      <>
        <span className={s.from}>{row.from}</span>
        <span className={s.arrow} aria-hidden="true">
          →
        </span>
        <span className="visuallyHidden"> to </span>
        <span>{row.to}</span>
      </>
    );
  }
  return <>{row.change}</>;
}

export function Results() {
  return (
    <section id="results" className="section">
      <div className="container">
        <header className="sectionHead">
          <h2 className="sectionTitle">Results</h2>
          <p className="sectionIntro">
            What changed because of work I led or shipped. Where the result belongs to a team, the row says so.
          </p>
        </header>

        <table className={s.table}>
          <caption className="visuallyHidden">Measured results, grouped by theme</caption>
          <thead>
            <tr>
              <th scope="col" className="narrow">
                Change
              </th>
              <th scope="col" className="narrow">
                Outcome
              </th>
              <th scope="col" className="narrow">
                Where
              </th>
            </tr>
          </thead>
          {results.map((group) => (
            <tbody key={group.group}>
              <tr className={s.groupRow}>
                <th colSpan={3} scope="rowgroup">
                  {group.group}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.outcome} className={s.row}>
                  <td className={s.change}>
                    <Change row={row} />
                  </td>
                  <th scope="row" className={s.outcome}>
                    {row.outcome}
                    {row.note ? <span className={s.note}>{row.note}</span> : null}
                  </th>
                  <td className={s.where}>{row.where}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
