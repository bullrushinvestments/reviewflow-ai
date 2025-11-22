import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ReviewFlow AI',
  description: 'AI-powered review response automation that generates personalized, brand-aligned responses to customer reviews across all platforms while learning from your business tone and values. Transforms review management from a time-consuming chore into a strategic customer retention and reputation building system.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
