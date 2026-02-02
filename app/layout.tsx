import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Requirements Sync | AI Agent Experiment',
  description: 'Synchronizing Outlook emails to Jira via Agentic AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
