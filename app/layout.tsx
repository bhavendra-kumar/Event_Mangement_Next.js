import './globals.css'
import Nav from '../components/Nav'

export const metadata = {
  title: 'Event Management',
  description: 'A minimal event management example with Next.js App Router',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '1rem' }}>
          <Nav />
          <main style={{ marginTop: '1.5rem' }}>{children}</main>
        </div>
      </body>
    </html>
  )
}
