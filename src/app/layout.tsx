import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Esther Mbanzabigwi - Software Engineer & AI Researcher',
  description: 'Software Engineer and AI Researcher passionate about building intelligent solutions for maternal health, mental wellness, and community empowerment in Rwanda and beyond.',
  keywords: ['Software Engineering', 'AI Research', 'Maternal Health', 'Machine Learning', 'Rwanda'],
  authors: [{ name: 'Esther Mbanzabigwi' }],
  openGraph: {
    title: 'Esther Mbanzabigwi - Software Engineer & AI Researcher',
    description: 'Building intelligent solutions for maternal health, mental wellness, and community empowerment.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  )
}
