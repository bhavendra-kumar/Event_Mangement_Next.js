import events from '../../../data/events.json'
import Link from 'next/link'

export async function generateStaticParams() {
  return events.map((ev: any) => ({ id: ev.id }))
}

export default function EventPage({ params }: { params: { id: string } }) {
  const event = events.find((e: any) => e.id === params.id)

  if (!event) {
    return (
      <div className="container">
        <h1>Event Not Found</h1>
        <p className="muted">We could not find the event you're looking for.</p>
        <p>
          <Link href="/events">Back to events</Link>
        </p>
      </div>
    )
  }

  return (
    <div>
      <section className="container">
        <h1>{event.title}</h1>
        <p className="muted">{event.date} · {event.location}</p>
        <p style={{ marginTop: 12 }}>{event.description}</p>
        <div style={{ marginTop: 12 }}>
          <Link href="/events">← Back to events</Link>
        </div>
      </section>
    </div>
  )
}
