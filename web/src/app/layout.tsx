import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: 'PWA Boilerplate',
    template: '%s | PWA Boilerplate',
  },
  description: 'Replace this description with your project description.',
  // PWA manifest
  manifest: '/manifest.json',
  appleWebApp: {
    capable:       true,
    statusBarStyle: 'default',
    title:          'PWA Boilerplate',
  },
};

export const viewport: Viewport = {
  // Respect device pixel ratio on mobile
  themeColor:          '#ffffff',
  width:               'device-width',
  initialScale:        1,
  maximumScale:        1,
  viewportFit:         'cover', // enables safe-area-inset-* on notched devices
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased`}>
        <ThemeProvider>
          <QueryProvider>
            {children}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
