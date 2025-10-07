import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '360科技网 - 探索科技前沿',
  description: '360科技网为您提供最新的科技新闻、产品评测、行业动态',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

