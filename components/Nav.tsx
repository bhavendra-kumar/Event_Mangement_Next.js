import Link from 'next/link'

export default function Nav() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontWeight: 700 }}>EventMgmt</div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link className="nav-link" href="/">Home</Link>
        <Link className="nav-link" href="/about">About</Link>
        <Link className="nav-link" href="/events">Events</Link>
        <Link className="nav-link" href="/contact">Contact</Link>
      </div>
    </nav>
  )
}
