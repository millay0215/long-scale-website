import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Long-Scale | Global Engineering & Market Entry Solutions',
  description: 'Your trusted partner for global engineering, project management, and market entry solutions across 6 continents.',
  keywords: 'engineering, project management, global expansion, market entry, automotive, manufacturing, AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
