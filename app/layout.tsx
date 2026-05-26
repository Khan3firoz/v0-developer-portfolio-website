import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono'
})

export const metadata: Metadata = {
  title: 'Firoz Khan | Senior Frontend & Full Stack Engineer',
  description: 'Frontend-focused Full Stack Engineer with 5+ years of experience building scalable, high-performance web applications using React.js, Next.js, Node.js, and modern AI integrations.',
  keywords: ['React Developer', 'Full Stack Engineer', 'Frontend Developer', 'Next.js', 'Node.js', 'AI Integration', 'Web Development'],
  authors: [{ name: 'Firoz Khan' }],
  creator: 'Firoz Khan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Firoz Khan | Senior Frontend & Full Stack Engineer',
    description: 'Frontend-focused Full Stack Engineer with 5+ years of experience building scalable, high-performance web applications.',
    siteName: 'Firoz Khan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Firoz Khan | Senior Frontend & Full Stack Engineer',
    description: 'Frontend-focused Full Stack Engineer with 5+ years of experience building scalable, high-performance web applications.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
