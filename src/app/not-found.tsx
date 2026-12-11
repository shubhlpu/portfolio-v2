import type { Metadata } from 'next';
import Link from 'next/link';
import s from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className={s.page}>
      <div className="container">
        <h1 className={s.title}>This page does not exist</h1>
        <p className={s.text}>The link may be old or mistyped. Everything on this site is on the home page.</p>
        <Link className={s.link} href="/">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
