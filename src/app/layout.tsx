import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { AccessibilityProvider } from '@/contexts/AccessibilityContext'

const inter = Inter({ 
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dòng Tiền Qua Các Triều Đại | Vietnamese Currency Exhibition',
  description: 'Triển lãm số về lịch sử tiền tệ Việt Nam từ thời phong kiến đến hiện đại. Khám phá hành trình tiền tệ qua các triều đại.',
  keywords: 'tiền tệ Việt Nam, lịch sử tiền tệ, triển lãm số, Vietnamese currency, museum, history',
  authors: [{ name: 'Vietnamese Currency Museum' }],
  openGraph: {
    title: 'Dòng Tiền Qua Các Triều Đại',
    description: 'Triển lãm tiền tệ Việt Nam - Du hành lịch sử qua các triều đại',
    type: 'website',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <LanguageProvider>
          <AccessibilityProvider>
            {children}
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
