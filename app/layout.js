import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  title: 'Webastra — AI Website Growth Intelligence',
  description: 'AI-powered UX, conversion, and trust audits designed to help businesses improve digital performance.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="https://customer-assets.emergentagent.com/job_44da1fea-cc99-455d-8aea-eb3976382e0b/artifacts/7fnruj2a_WA-Logo.png" />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased bg-white text-[#0a1a2f]">
        {children}
      </body>
    </html>
  )
}
