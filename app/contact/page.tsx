"use client"

import { useState } from 'react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus(null)
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      })

      const data = await res.json()
      if (res.ok) {
        setStatus('Message sent — thank you!')
        setName('')
        setMessage('')
      } else {
        setStatus(data.error || 'Failed to send message')
      }
    } catch (err) {
      setStatus('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <section className="container">
        <h1>Contact Us</h1>
        <p className="muted">Send us a message and we'll get back to you.</p>

        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

          <label style={{ marginTop: 8 }} htmlFor="message">Message</label>
          <textarea id="message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" />

          <div style={{ marginTop: 12 }}>
            <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button>
          </div>
        </form>

        {status && <p style={{ marginTop: 12 }}>{status}</p>}
      </section>
    </div>
  )
}
