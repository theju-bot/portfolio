import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SITE } from '@/data/portfolio'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.shortName} | ${SITE.role}`,
  description: SITE.description,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicon/apple-touch-icon.png',
  },
  keywords: [
    'Thesigan Yogarasa',
    'Theju',
    'Full-Stack Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Python',
    'Machine Learning',
    'Sri Lanka',
  ],
  authors: [{ name: SITE.name, url: SITE.github }],
  creator: SITE.name,
  openGraph: {
    title: `${SITE.shortName} | ${SITE.role}`,
    description: SITE.description,
    url: SITE.url,
    siteName: 'Theju.dev',
    images: [
      {
        url: '/og/og.webp',
        width: 1200,
        height: 630,
        alt: `${SITE.name} | ${SITE.role}`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.shortName} | ${SITE.role}`,
    description: SITE.description,
    images: ['/og/og.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const themeInitScript = `try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#0A0A0A');}}catch(e){}`

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.role,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'LK',
  },
  sameAs: [SITE.github, SITE.linkedin],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className='min-h-full flex flex-col bg-bg text-fg antialiased'>
        <a
          href='#main-content'
          className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-bg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg'
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
