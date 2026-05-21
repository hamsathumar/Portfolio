import type { Metadata } from 'next'
import { Syne, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Hamsath Umar — Industrial IT Undergraduate',
  description:
    'Portfolio of Hamsath Umar — BSc Industrial Information Technology student at Uva Wellassa University. Building real solutions through full-stack development.',
  openGraph: {
    title: 'Hamsath Umar — Portfolio',
    description: 'Building real solutions for real problems.',
    url: 'https://hamsath.vercel.app',
    siteName: 'Hamsath Umar',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamsath Umar — Portfolio',
    description: 'Building real solutions for real problems.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text-primary font-body antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
