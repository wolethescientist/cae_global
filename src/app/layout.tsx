import type { Metadata } from 'next'
import { Outfit, Playfair_Display } from 'next/font/google'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'CAE Global LLC | Advancing Aviation Across the Globe',
  description: 'CAE Global LLC provides world-class aviation training, simulation technology, and strategic aircraft services to governments and organizations worldwide.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable} antialiased bg-background text-foreground`}>{children}</body>
    </html>
  )
}
