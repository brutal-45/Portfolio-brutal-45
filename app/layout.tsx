import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Viraj Jadhav · Developer & Creator',
  description: 'Viraj Jadhav (@brutal-45) builds open-source AI tools, practical web apps, and learning resources. Explore selected projects and connect.',
  metadataBase: new URL('https://portfolio-brutal-45.onrender.com'),
  openGraph: {
    title: 'Viraj Jadhav · Developer & Creator',
    description: 'Open-source AI tools, practical web apps, and learning resources by @brutal-45.',
    url: 'https://portfolio-brutal-45.onrender.com',
    siteName: 'Viraj Jadhav Portfolio',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
