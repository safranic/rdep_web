import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'El Racó de Pensar',
  description: 'Llibres, converses i reflexions per Jordi Fàbregas',
  openGraph: {
    title: 'El Racó de Pensar',
    description: 'Llibres, converses i reflexions per Jordi Fàbregas',
    url: 'https://rdep.substack.com',
    siteName: 'El Racó de Pensar',
    locale: 'ca_ES',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ca" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
