import Link from 'next/link'
import events from '../../data/events.json'

export const revalidate = false

export default function EventsPage() {
  return (
    <div>
      <section className="container">
        <h1>Events</h1>
        <p className="muted">This list is statically rendered from `data/events.json` at build time.</p>

        <div className="grid" style={{ marginTop: 12 }}>
          {events.map((ev: any) => (
            <article key={ev.id} className="card">
              <h3>
                <Link href={`/events/${ev.id}`}>{ev.title}</Link>
              </h3>
              <p className="muted">{ev.date} · {ev.location}</p>
              <p style={{ marginTop: 8 }}>{ev.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
