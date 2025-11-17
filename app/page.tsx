import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      <section className="container">
        <h1>Welcome to Event Management</h1>
        <p className="muted">A minimal example built with Next.js App Router and static data.</p>
        <p>
          Browse the <Link href="/events">events</Link> or learn <Link href="/about">about</Link> this demo.
        </p>
      </section>

      <section style={{ marginTop: 16 }} className="container">
        <h2>Quick Actions</h2>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/events"><button>See Events</button></Link>
          <Link href="/contact"><button>Contact Us</button></Link>
        </div>
      </section>
    </div>
  )
}
