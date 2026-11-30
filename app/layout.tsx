import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invisible Grills Vizag | Safety Grills, Cloth Hangers & Steel Fabrication',
  description: 'Invisible grills in Visakhapatnam, ceiling cloth hangers in Arilova Vizag, and custom iron and steel gates. Free site visit and quote — call +91 80740 63137.',
  icons: {
    icon: '/rr-enterprises-logo.png',
    apple: '/rr-enterprises-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#103d3b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
