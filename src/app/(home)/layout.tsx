import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import './instrument.css';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-plex-sans',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

// The home page has its own look (see instrument.css). Everything in it sits inside .ins.
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <div className={`ins ${plexSans.variable} ${plexMono.variable}`}>{children}</div>;
}
