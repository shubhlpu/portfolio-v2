import type { Metadata } from 'next';
import { Guilloche } from '@/components/Guilloche';
import { profile } from '@/content/site';
import s from './og.module.css';

/*
 * The social preview card. public/og.png is a 1200 x 630 screenshot of this page.
 * After changing it, run the site, open /og/ at that size and save a new screenshot.
 */

export const metadata: Metadata = {
  title: 'Social card',
  robots: { index: false, follow: false },
};

export default function OgCard() {
  return (
    <main className={s.card}>
      <Guilloche id="og" className={s.rosette} />
      <p className={s.name}>
        <span>{profile.firstName}</span>
        <span>{profile.lastName}</span>
      </p>
      <p className={s.role}>{profile.role}</p>
      <p className={s.line}>Banking, lending and insurance products. React, Next.js, TypeScript, NestJS, Java, Kafka.</p>
    </main>
  );
}
