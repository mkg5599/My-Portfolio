import './globals.css'
import { Archivo, DM_Mono } from 'next/font/google'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: '400', variable: '--font-dm-mono' })

const title = 'Manoj Kumar Gummadi | Portfolio'
const description =
  'Portfolio of Manoj Kumar Gummadi, a software engineer building full-stack web and mobile applications, backend services and AI tools.'

export const metadata = {
  metadataBase: new URL('https://manojkumargummadi.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Manoj Kumar Gummadi',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmMono.variable}`}>
      <body className="bg-page font-sans text-ink antialiased">{children}</body>
    </html>
  )
}
