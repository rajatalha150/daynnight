import './globals.css'
import { Inter } from 'next/font/google'
import { CartProvider } from '@/contexts/CartContext'
import { AuthProvider } from '@/components/AuthProvider'
import SupportChat from '@/components/SupportChat'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Day & Night Inc. - Your Daily Essentials Store',
  description: 'Shop quality products for your daily needs - from home essentials to personal care.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            {children}
            <SupportChat />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}