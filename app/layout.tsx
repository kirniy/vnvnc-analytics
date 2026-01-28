import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'VNVNC Analytics Dashboard',
  description: 'Аналитика Telegram-канала VNVNC',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
