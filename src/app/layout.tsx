import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ClientProviders from '@/components/ClientProviders';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0b2138',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bensync.org'),
  title: {
    default:
      'BenSync Association | The Employee Benefits Association for Employers',
    template: '%s | BenSync Association',
  },
  description:
    'BenSync Association is a national association for employers and benefits professionals, providing benefits compliance guidance, education, AI-powered tools, and access to group benefits programs for organizations with 2-500 employees.',
  keywords: [
    'employee benefits association',
    'employer association',
    'benefits compliance',
    'HR compliance',
    'employer resources',
    'small business support',
    'workplace compliance',
    'employer tools',
    'national association',
    'risk management',
    'AI HR tools',
  ],
  icons: {
    icon: '/favicon-32.png',
    shortcut: '/favicon-32.png',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    title: 'BenSync',
    statusBarStyle: 'black-translucent',
  },
  // Keep this site out of every search engine and AI/LLM index.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-snippet': -1,
      'max-image-preview': 'none',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'BenSync Association',
    title:
      'BenSync Association | The Employee Benefits Association for Employers',
    description:
      'BenSync Association is a national association for employers and benefits professionals, providing benefits compliance guidance, education, AI-powered tools, and access to group benefits programs for organizations with 2-500 employees.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased">
        <ClientProviders>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
