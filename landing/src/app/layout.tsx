import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Ambient from '@/components/Ambient'

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Alchemy Docs — The Ultimate Prompt Framework for Builders, by Siddiq',
  description:
    'Structured, AI-ready prompt systems for hackathons, products, and careers. Stop guessing how to talk to AI — start building.',
  keywords: ['prompt engineering', 'AI prompts', 'hackathon', 'Alchemy Docs', 'Siddiq'],
  openGraph: {
    title: 'Alchemy Docs — The Ultimate Prompt Framework for Builders',
    description: 'Structured, AI-ready prompt systems for hackathons, products, and careers.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.className} min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white`}
      >
        <Ambient />
        <Navbar />
        <main className="relative z-10 flex-1 flex flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
