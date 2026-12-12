import { useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { ArrowRight, BookOpen, ChevronDown, Menu, X, Mail, Phone, Globe2 } from 'lucide-react'
import { email, authorEmail, supportEmail, phone } from '@/lib/site'
import type { ReactNode } from 'react'

export const navigation = [
  ['Home', '/'], ['About', '/about'], ['Books', '/books'], ['Authors', '/authors'],
  ['Articles', '/articles'], ['Events', '/events'], ['Services', '/services'],
  ['Contact', '/contact'],
  ['Pricing', '/pricing'], ['How it works', '/how-it-works'], ['Free preview', '/free-preview'], ['Author approval', '/author-approval'], ['Verify us', '/verify-us'],
] as const

export function Brand({ light = false }: { light?: boolean }) {
  return <a href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Litoracircle home"><span className="brand-mark"><BookOpen size={23} strokeWidth={1.35} /></span><span>Litoracircle<span className="brand-caption">A GLOBAL LITERARY COMMUNITY</span></span></a>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: state => state.location.pathname })
  const active = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)
  return <header className="site-header"><div className="container header-inner"><Brand /><nav aria-label="Main navigation" className="desktop-nav">{[navigation[0], ...navigation.slice(2, 6)].map(([label, href]) => <a href={href} key={href} className={active(href) ? 'active' : ''} aria-current={active(href) ? 'page' : undefined}>{label}</a>)}<details className="more-nav"><summary className={[navigation[1], ...navigation.slice(6)].some(([, href]) => active(href)) ? 'active' : ''}>More <ChevronDown size={13} /></summary><div className="nav-dropdown">{[navigation[1], ...navigation.slice(6)].map(([label, href]) => <a key={href} href={href} aria-current={active(href) ? 'page' : undefined}>{label}</a>)}</div></details></nav><a href="/join" className="button header-cta">Join Litoracircle <ArrowRight size={15} /></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="mobile-nav container" id="mobile-navigation" aria-label="Mobile navigation">{navigation.map(([label, href]) => <a key={href} href={href} className={active(href) ? 'active' : ''} onClick={() => setOpen(false)} aria-current={active(href) ? 'page' : undefined}>{label}</a>)}<a className="button" href="/join">Join Litoracircle <ArrowRight size={16} /></a></nav>}</header>
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div className="footer-about"><Brand light /><p>A home for remarkable books, meaningful conversations, and the people who bring stories to life.</p><span className="footer-note"><Globe2 size={15} /> Many voices. One literary circle.</span></div><div><h3>Explore the circle</h3><div className="footer-links">{navigation.slice(0, 6).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></div><div><h3>For your next chapter</h3><div className="footer-links">{navigation.slice(6).map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="/join">Join Litoracircle</a><a href="/faq">FAQ</a><a href="/author-agreement">Draft author agreement</a><a href="/publication-disclosure">Publication disclosure</a></div></div><div className="footer-contact"><h3>Let’s start a conversation</h3><a href={`mailto:${email}`}><Mail size={16} />{email}</a><a href={`mailto:${authorEmail}`}>Author enquiries: {authorEmail}</a><a href={`mailto:${supportEmail}`}>Support: {supportEmail}</a><a href="tel:+447412933636"><Phone size={16} />{phone}</a><p>Have a book, an idea, or a story to share? We’d love to hear from you.</p><a href="/contact" className="text-link light">Get in touch <ArrowRight size={16} /></a></div></div><div className="container footer-bottom"><span>© {new Date().getUTCFullYear()} Litoracircle. All rights reserved.</span><div><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a></div><span>Stories are better shared.</span></div></footer>
}

export function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a href={href} className={`button ${secondary ? 'button-secondary' : ''}`}>{children}<ArrowRight size={16} /></a>
}

export function SectionTitle({ eyebrow, title, intro, href, linkLabel = 'Explore more' }: { eyebrow: string; title: ReactNode; intro?: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}</div>{href && <a className="text-link" href={href}>{linkLabel} <ArrowRight size={17} /></a>}</div>
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return <section className="page-hero"><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div></section>
}

export function CTA({ title = 'Every story deserves a circle.', text = 'Find your next book, share your work, or start a conversation. There’s a place for you here.', href = '/join', label = 'Join Litoracircle' }: { title?: string; text?: string; href?: string; label?: string }) {
  return <section className="cta-section"><div className="container cta-inner"><div><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>{title}</h2><p>{text}</p></div><ButtonLink href={href}>{label}</ButtonLink></div></section>
}
