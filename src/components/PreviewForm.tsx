import { useState } from 'react'
import type { FormEvent } from 'react'
import { services } from '@/data/services'
import { authorEmail } from '@/lib/site'

export function PreviewForm() {
 const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const form = event.currentTarget
  setStatus('sending')
  const body = new URLSearchParams()
  new FormData(form).forEach((value,key) => body.append(key,String(value)))
  try {
   const response = await fetch('/__forms.html', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:body.toString() })
   if (!response.ok) throw new Error('Unable to submit')
   setStatus('success')
  } catch { setStatus('error') }
 }
 if (status === 'success') return <div className="form-success" role="status"><h2>Your preview request has been received.</h2><p>The team can contact you using the supplied email to arrange email interview prompts or a 15-minute voice session, then prepare your feature and layout preview. This is not a publication confirmation or an agreement to purchase. No payment is due for this request.</p><button className="button" onClick={() => setStatus('idle')}>Submit another book</button></div>
 return <form className="contact-form" name="free-preview" method="POST" action="/__forms.html" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit}><h2>Introduce your book.</h2><p>Fields marked * are required. No payment details needed.</p><input type="hidden" name="form-name" value="free-preview" /><div className="honeypot" aria-hidden="true"><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div><label>Full name *<input name="name" autoComplete="name" maxLength={150} required /></label><label>Email address *<input name="email" type="email" autoComplete="email" maxLength={254} required /></label><label>Author website (optional)<input name="website" type="url" placeholder="https://" maxLength={1000} /></label><label>Book title *<input name="book-title" maxLength={300} required /></label><label>Book genre *<input name="genre" maxLength={150} required /></label><label>Book description *<textarea name="description" rows={5} minLength={20} maxLength={6000} required /></label><label>Book purchase or information link (optional)<input name="book-link" type="url" placeholder="https://" maxLength={1000} /></label><label>Preferred service *<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(service => <option key={service.id}>{service.title}</option>)}<option>Not sure — please advise</option></select></label><label>Additional information (optional)<textarea name="additional-information" rows={3} maxLength={4000} /></label><label className="checkbox-label"><input name="privacy-acknowledgement" type="checkbox" value="yes" required /><span>I consent to LitoraCircle using these details to assess and respond to my request as described in the <a href="/privacy-policy">Privacy Policy</a>. *</span></label><p className="form-note">Do not send a full manuscript, sensitive information or passwords. This request does not subscribe you to a newsletter.</p>{status === 'error' && <p role="alert" className="form-error">Your request could not be sent. Your entries are preserved. Retry or email <a href={`mailto:${authorEmail}`}>{authorEmail}</a>.</p>}<button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending request…' : 'Request my free preview'}</button></form>
}
