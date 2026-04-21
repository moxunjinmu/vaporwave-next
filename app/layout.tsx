import type { Metadata, Viewport } from 'next';
import { Orbitron, Zen_Maru_Gothic, Noto_Sans_JP } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
});

const zenMaru = Zen_Maru_Gothic({
  variable: '--font-zen-maru',
  subsets: ['latin'],
  weight: ['300', '400', '700'],
});

const notoSansJP = Noto_Sans_JP({
  variable: '--font-noto-sans-jp',
  subsets: ['latin'],
  weight: ['300', '400'],
});

export const viewport: Viewport = {
  themeColor: '#0d0221',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://memory.dream'),
  title: 'MEMORY.DREAM — Personal Portal',
  description: '穿越复古未来的边界。创意开发者的数字美学作品集，展示赛博朋克风格的前沿数字创作。',
  keywords: ['创意开发', '数字美学', '赛博朋克', 'WebGL', '3D', '前端开发', 'Vaporwave', 'portfolio'],
  authors: [{ name: 'MEMORY.DREAM' }],
  creator: 'MEMORY.DREAM',
  publisher: 'MEMORY.DREAM',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://memory.dream',
    siteName: 'MEMORY.DREAM',
    title: 'MEMORY.DREAM — Personal Portal',
    description: '穿越复古未来的边界。创意开发者的数字美学作品集。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MEMORY.DREAM — Personal Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MEMORY.DREAM — Personal Portal',
    description: '穿越复古未来的边界。创意开发者的数字美学作品集。',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://memory.dream',
  },
  category: 'portfolio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'MEMORY.DREAM',
    description: '创意开发者，专注于数字美学与前沿技术',
    url: 'https://memory.dream',
    jobTitle: 'Creative Developer',
    knowsAbout: ['WebGL', '3D', 'Creative Coding', 'UI/UX Design', 'Frontend Development'],
    alumniOf: '',
    worksFor: '',
    sameAs: [],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Creative Developer',
      description: '专注于数字美学与前沿技术的创意开发者',
    },
  };

  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${orbitron.variable} ${zenMaru.variable} ${notoSansJP.variable}`}>
        {children}
      </body>
    </html>
  );
}
