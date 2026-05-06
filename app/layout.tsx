import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnRadar — Predict Customer Churn from Email Engagement',
  description: 'Analyzes email open/click patterns to predict which customers will churn. Get health scores and automated intervention campaign suggestions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="642d534c-79ab-49c0-85ea-e82d1017780a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
