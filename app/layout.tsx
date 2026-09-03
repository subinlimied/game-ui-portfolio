import type { Metadata } from 'next';
import './globals.css';

const title = 'Lim SuBin — Game UI/UX Portfolio';
const description =
  '모바일 게임 11종의 UI/UX와 2D 아트를 담당한 게임 UI/UX 아티스트 임수빈의 포트폴리오입니다.';
const descriptionEn =
  'Game UI/UX artist Lim SuBin — UI systems, interaction, progression and live ops across 11 shipped mobile titles.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description: descriptionEn,
    images: [
      {
        url: '/og.png',
        width: 1731,
        height: 909,
        alt: 'Lim SuBin — Game UI/UX Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: descriptionEn,
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
