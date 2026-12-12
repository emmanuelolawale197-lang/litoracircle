import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { email, authorEmail, supportEmail } from '@/lib/site'

export function ContactForm({ kind = 'contact', context = '', heading = 'Tell us what’s on your mind.' }: { kind?: 'contact' | 'join' | 'event-interest' | 'author-enquiry' | 'support'; context?: string; heading?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [topic, setTopic] = useState(context || (kind === 'join' ? 'Join Litoracircle' : kind === 'support' ? 'Customer support' : kind === 'author-enquiry' ? 'Author and business enquiry' : 'General enquiry'))
  useEffect(() => {
    const requestedTopic = new URLSearchParams(window.location.search).get('topic')
    if (requestedTopic) setTopic(requestedTopic)
  }, [])
  const recipient = kind === 'support' ? supportEmail : kind === 'author-enquiry' || kind === 'event-interest' || kind === 'join' ? authorEmail : email
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const fields = new FormData(form)
      const data = new URLSearchParams()
      fields.forEach((value, key) => data.append(key, String(value)))
      const response = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() })
      if (!response.ok) throw new Error('Submission failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }
  if (status === 'success') return <div className="form-success" role="status"><CheckCircle2 size={40} strokeWidth={1.4} /><h2>Thank you for reaching out.</h2><p>Your {kind === 'event-interest' ? 'event enquiry' : kind === 'join' ? 'joining enquiry' : 'message'} has been received. The Litoracircle team can reply using the email you provided.{kind === 'event-interest' && ' This is an enquiry, not a confirmed booking.'}</p><button className="button button-secondary" onClick={() => setStatus('idle')}>Send another message <ArrowRight size={16} /></button></div>
  return <form className="contact-form" name={kind} method="POST" action="/__forms.html" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit}><h2>{heading}</h2><p className="form-intro">A good conversation starts with a few words.</p><p className="form-note">Enquiry contact: <a href={`mailto:${recipient}`}>{recipient}</a>.</p><input type="hidden" name="form-name" value={kind} /><input type="hidden" name="context" value={context} /><div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div><div className="form-row"><label>Your name *<input name="name" autoComplete="name" required maxLength={150} placeholder="Full name" /></label><label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div><div className="form-row"><label>I’m a<select name="role" defaultValue={kind === 'author-enquiry' ? 'Author' : 'Reader'}><option>Reader</option><option>Author</option><option>Publisher</option><option>Literary organiser</option><option>Media professional</option><option>Other literary participant</option></select></label><label>What brings you here?<input name="topic" value={topic} onChange={event => setTopic(event.target.value)} required maxLength={250} /></label></div><label>{kind === 'join' ? 'Tell us how you’d like to get involved' : 'Your message'} *<textarea name="message" required minLength={10} maxLength={6000} rows={6} placeholder={kind === 'join' ? 'Your interests, your book, or an idea you’d like to share…' : 'A little about your book, your plans, or how we can help…'} /></label>{kind === 'join' && <label className="checkbox-label"><input type="checkbox" name="updates" value="yes" />I’d also like to receive occasional reading recommendations and community updates by email. I can unsubscribe at any time.</label>}<label className="checkbox-label"><input type="checkbox" name="privacy-acknowledgement" value="yes" required /><span>I have read the <a href="/privacy-policy">Privacy Policy</a> and understand how my enquiry is handled. *</span></label><p className="form-note">Please do not include payment details, passwords, or sensitive personal information. Fields marked * are required.</p>{status === 'error' && <p className="form-error" role="alert">Your message could not be sent. Please try again, or email <a href={`mailto:${recipient}`}>{recipient}</a>. Your entries are still here.</p>}<button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending your message…' : kind === 'join' ? 'Send joining enquiry' : kind === 'event-interest' ? 'Request event information' : 'Send message'}<ArrowRight size={16} /></button></form>
}
