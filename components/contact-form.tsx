'use client'

import { useState } from 'react'

export function ContactForm({ initialInterest = '', projectNames }: { initialInterest?: string; projectNames: string[] }) {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage(''); setSending(true)
    const form = event.currentTarget
    const formData = new FormData(form)
    const data: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(formData.entries())
    data.communicationConsent = formData.get('communicationConsent') === 'true'
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const result = await response.json()
      if (!response.ok) { setMessage(result.error || 'We could not send your enquiry. Please try again later.'); return }
      setMessage('Thank you. Your enquiry has been sent.'); form.reset()
    } catch { setMessage('We could not send your enquiry right now. Please try again later.') }
    finally { setSending(false) }
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
    <label>Phone number<input name="phone" autoComplete="tel" type="tel" required pattern="[+0-9() -]{7,20}" title="Enter a valid phone number." /></label>
    <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
    <label>Interested project<select name="project" defaultValue={initialInterest}><option value="">Select a project</option>{projectNames.map((projectName) => <option key={projectName} value={projectName}>{projectName}</option>)}<option value="Site Visit">Site visit</option><option value="General Enquiry">General enquiry</option></select></label>
    <label>Preferred contact method<select name="contactMethod" defaultValue="Phone"><option>Phone</option><option>Email</option><option>WhatsApp</option></select></label>
    <label className="full">Message<textarea name="message" maxLength={2000} placeholder="How can we help?" /></label>
    <label className="full consent-field"><input name="communicationConsent" type="checkbox" value="true" required /><span>I agree to receive communication via SMS, RCS, and WhatsApp and I accept the <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms &amp; Conditions</a>.</span></label>
    <div className="full"><button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Submit enquiry'}</button></div>
    {message && <p className="form-message" role="status">{message}</p>}
  </form>
}
