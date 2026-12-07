import type { Metadata } from 'next';
import { Pretendard } from 'next/font/google';
import './globals.css';

const pretendard = Pretendard({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'MC Meditation - 마음을챙기는 명상 앱',
  description: '일상의 스트레스를 해소하고 마음의 평화를 찾을 수 있는 모바일 명상 애플리케이션',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
