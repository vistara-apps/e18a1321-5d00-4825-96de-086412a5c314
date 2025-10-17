import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './components/Providers'

export const metadata: Metadata = {
  title: 'SubTracker - Reclaim Control of Your Subscriptions',
  description: 'Manage and cancel digital subscriptions with Web3 privacy',
  openGraph: {
    title: 'SubTracker',
    description: 'Reclaim control of your subscriptions with Web3 privacy',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
