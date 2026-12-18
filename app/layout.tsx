import type { Metadata, Viewport } from 'next'
import { SiteHeader } from '@/components/site-header'
import { FloatingWhatsapp } from '@/components/floating-whatsapp'
import { SiteFooter } from '@/components/site-sections'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sreeavaniproperties.com'),
  title: { default: 'Sree Avani Properties | Find Your Place. Build Your Future.', template: '%s | Sree Avani Properties' },
  description: 'Explore thoughtfully planned property opportunities and ongoing projects in Telangana with Sree Avani Properties.',
  openGraph: { type: 'website', locale: 'en_IN', siteName: 'Sree Avani Properties', title: 'Sree Avani Properties', description: 'Thoughtfully planned property opportunities in Telangana.' },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background" data-scroll-behavior="smooth"><body className="font-sans"><SiteHeader />{children}<SiteFooter /><FloatingWhatsapp /></body></html>
}
