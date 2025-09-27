import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ISR Command & Control System',
  description: 'Intelligence, Surveillance, and Reconnaissance Command & Control Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body style={{fontFamily: 'Inter, sans-serif'}}>{children}</body>
    </html>
  )
}