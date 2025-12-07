import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Madhav Vij | Marketing Strategist & Performance Marketer",
  description:
    "Performance-driven marketing professional with hands-on experience in social media strategy, paid advertising, content creation, and design. Generated 25,000+ qualified leads.",
  keywords:
    "marketing strategist, performance marketer, meta ads, google ads, social media manager, content creator, lead generation, madhav vij",
  authors: [{ name: "Madhav Vij" }],
  openGraph: {
    title: "Madhav Vij | Marketing Strategist & Performance Marketer",
    description: "I build brands people notice, and ads that deliver leads.",
    url: "https://madhavvij.com",
    siteName: "Madhav Vij Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Madhav Vij - Marketing Strategist",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madhav Vij | Marketing Strategist & Performance Marketer",
    description: "I build brands people notice, and ads that deliver leads.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
