import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { profile, siteUrl } from '@/content/site';
import './globals.css';

// One family, used at three widths (see globals.css).
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: 'profile',
    url: `${siteUrl}/`,
    title,
    description: profile.description,
    siteName: profile.name,
    locale: 'en_IN',
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: profile.description,
    images: [`${siteUrl}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#10242c' },
    { media: '(prefers-color-scheme: dark)', color: '#10242c' },
  ],
};

// Runs before first paint: marks that JavaScript is on (scroll reveals depend on it)
// and applies a saved theme, so there is no flash.
const themeScript = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}`;

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: `${siteUrl}/`,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  worksFor: { '@type': 'Organization', name: 'slice' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Lovely Professional University' },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'NestJS', 'Java', 'Spring Boot', 'Apache Kafka', 'AWS'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
