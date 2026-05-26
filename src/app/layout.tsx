import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { MobileStickyCTA } from '@/components/layout/mobile-sticky-cta'

export const metadata: Metadata = {
  title: 'MasterService - Repair of washing machines, plumbing, 24/7',
  description: 'Professional repair of washing machines, dishwashers, plumbing. Master arrives in 30 minutes. Fixed price. Warranty up to 12 months. Moscow and region.',
  keywords: 'repair washing machine, plumber, clog removal, dishwasher repair, meter verification, home repair',
  openGraph: {
    title: 'MasterService - Home appliance repair',
    description: 'Master arrives in 30 minutes. Fixed price. Warranty.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  )
}
