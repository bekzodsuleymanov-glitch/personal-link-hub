import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Bekzod Aliyev | Shaxsiy Link Hub',
  description: 'Barcha muhim havolalar, loyihalar va ijtimoiy tarmoqlar bitta joyda.',
  keywords: ['Linktree alternativi', 'Personal Link Hub', 'Bekzod Aliyev', 'Dasturchi', 'Portfolio'],
  authors: [{ name: 'Bekzod Aliyev' }],
  metadataBase: new URL('https://linkhub.uz'),
  openGraph: {
    title: 'Bekzod Aliyev | Shaxsiy Link Hub',
    description: 'Barcha muhim havolalar, loyihalar va ijtimoiy tarmoqlar bitta joyda.',
    url: 'https://linkhub.uz',
    siteName: 'Personal Link Hub',
    locale: 'uz_UZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bekzod Aliyev | Shaxsiy Link Hub',
    description: 'Barcha muhim havolalar, loyihalar va ijtimoiy tarmoqlar bitta joyda.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-indigo-50/40 dark:from-slate-950 dark:via-zinc-900 dark:to-indigo-950/30 text-slate-800 dark:text-slate-100 antialiased transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
