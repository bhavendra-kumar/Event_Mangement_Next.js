import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, message } = body || {}

    if (!name || !message) {
      return NextResponse.json({ success: false, error: 'Missing name or message' }, { status: 400 })
    }

    // In a real app you'd persist the message or send an email. For this demo we just echo.
    return NextResponse.json({ success: true, message: 'Message received' })
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Invalid JSON or request' }, { status: 400 })
  }
}
