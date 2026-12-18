import { NextResponse } from 'next/server'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+0-9() -]{7,20}$/
export async function POST(request: Request) {
  let payload: unknown
  try { payload = await request.json() } catch { return NextResponse.json({ error: 'Please submit valid form details.' }, { status: 400 }) }
  if (!payload || typeof payload !== 'object') return NextResponse.json({ error: 'Please submit valid form details.' }, { status: 400 })
  const data = payload as Record<string, unknown>
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const phone = typeof data.phone === 'string' ? data.phone.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const project = typeof data.project === 'string' ? data.project : ''
  const contactMethod = typeof data.contactMethod === 'string' ? data.contactMethod : ''
  const message = typeof data.message === 'string' ? data.message.trim() : ''
  const communicationConsent = data.communicationConsent === true
  const { getPublishedProjects } = await import('@/lib/cms')
  const projectNames = new Set([...(await getPublishedProjects()).map((entry) => entry.title), 'Site Visit', 'General Enquiry', ''])
  if (name.length < 2 || name.length > 100 || !phonePattern.test(phone) || !emailPattern.test(email) || email.length > 254 || !projectNames.has(project) || !['Phone', 'Email', 'WhatsApp'].includes(contactMethod) || message.length > 2000 || !communicationConsent) return NextResponse.json({ error: 'Please check the fields and try again.' }, { status: 400 })
  const endpoint = process.env.ENQUIRY_ENDPOINT
  if (!endpoint) return NextResponse.json({ error: 'The enquiry service is not configured yet. Please contact the company directly once contact details are available.' }, { status: 503 })
  let target: URL
  try { target = new URL(endpoint) } catch { return NextResponse.json({ error: 'The enquiry service is not configured correctly.' }, { status: 503 }) }
  if (target.protocol !== 'https:' && process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'The enquiry service is not configured securely.' }, { status: 503 })
  try {
    const response = await fetch(target, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, phone, email, project, contactMethod, message, communicationConsent, consentedAt: new Date().toISOString() }), signal: AbortSignal.timeout(8000) })
    if (!response.ok) return NextResponse.json({ error: 'We could not send your enquiry. Please try again later.' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'We could not send your enquiry right now. Please try again later.' }, { status: 502 }) }
}
