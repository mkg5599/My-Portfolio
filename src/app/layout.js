import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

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
    <html lang="en">
      <body className={`${inter.className} bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100`}>{children}</body>
    </html>
  )
}
