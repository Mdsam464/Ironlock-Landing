import './globals.css'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'Touchstone Labs — Enterprise AI Wrapper Mobile Apps',
  description: 'Touchstone Labs builds enterprise-grade AI wrapper mobile apps with deterministic logic, air-gapped privacy, and audit-ready traceability. Explore IronLock, Bridge, and Sentinel Vision.',
  keywords: ['AI wrappers', 'mobile apps', 'enterprise AI', 'deepfake detection', 'AI security', 'IronLock', 'Bridge', 'Sentinel Vision', 'audit-ready AI', 'air-gapped AI'],
  authors: [{ name: 'Touchstone Labs' }],
  openGraph: {
    title: 'Touchstone Labs — Certainty in the Age of Intelligence',
    description: 'Enterprise-grade AI wrapper mobile apps. Deterministic. Air-gapped. Audit-ready.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Touchstone Labs — Certainty in the Age of Intelligence',
    description: 'We build the apps that power the next era of AI.',
  },
  robots: 'index, follow',
}

export const viewport = {
  themeColor: '#0D1117',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            style: {
              background: '#161B22',
              border: '1px solid rgba(0, 255, 65, 0.25)',
              color: '#F0F6FC',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
            },
          }}
        />
      </body>
    </html>
  )
}
