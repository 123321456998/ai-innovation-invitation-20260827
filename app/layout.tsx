import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '党建引领·数智赋能 AI创新竞赛邀请函',
  description: '2026年8月27日 9:30，免税大厦38楼会议室',
  openGraph: {
    title: '党建引领·数智赋能 AI创新竞赛邀请函',
    description: '2026年8月27日 9:30，免税大厦38楼会议室',
    images: ['/invitation-fast.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
