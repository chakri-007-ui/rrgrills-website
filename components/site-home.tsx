'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDown, Check, ChevronDown, Clock3, MapPin, Menu, Phone, ShieldCheck, Sparkles, X } from 'lucide-react'

const phone = '+918074063137'
function Facebook() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.4-.1-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v2.1H7.2v3.2h2.9V21h3.4Z" /></svg>
}
function Instagram() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
}
const services = [
  { number: '01', title: 'Invisible Grills', text: 'Open views. A safer home. Marine-grade stainless steel cables for balconies, windows and high-rise living.', image: '/vizag-balcony.png', alt: 'Modern Vizag balcony with discreet invisible safety grills', label: 'HOME SAFETY', href: '#invisible-grills' },
  { number: '02', title: 'Ceiling Cloth Hangers', text: 'Make every inch work harder with smooth pulley systems and rust-resistant drying rods.', image: '/ceiling-cloth-hanger-installation.png', alt: 'Ceiling-mounted pulley clothes hanger on a bright Vizag apartment balcony', label: 'SMART LIVING', href: '#cloth-hangers' },
  { number: '03', title: 'Gates & Steel Works', text: 'Made to measure, made to last. Custom gates, railings, safety doors and more.', image: '/custom-steel-gate.png', alt: 'Custom charcoal steel driveway gate at a modern coastal home', label: 'BUILT TO LAST', href: '#fabrication' },
]
const galleryItems = [
  { title: 'A safer kind of open', category: 'Invisible Grills', image: '/vizag-balcony.png', alt: 'Balcony with discreet invisible safety grills overlooking Vizag' },
  { title: 'Thoughtful everyday living', category: 'Cloth Hangers', image: '/ceiling-cloth-hanger-installation.png', alt: 'Ceiling-mounted pulley clothes hanger on a sunlit coastal apartment balcony' },
  { title: 'Crafted for your home', category: 'Gates & Grills', image: '/custom-steel-gate.png', alt: 'Handcrafted steel driveway gate and coastal home facade' },
]

function QuoteForm() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = `Hi, I'd like a free quote. Name: ${data.get('name')}, Phone: ${data.get('phone')}, Service: ${data.get('service')}, Area: ${data.get('area')}`
    window.open(`https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <form className="quote-form" onSubmit={submit}>
    <label>Your name<input required name="name" placeholder="How should we address you?" autoComplete="name" /></label>
    <label>Phone number<input required name="phone" type="tel" inputMode="tel" pattern="[+]?[0-9][0-9 ]{7,17}" placeholder="Your contact number" autoComplete="tel" /></label>
    <label>What do you need?<select required name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Invisible Grills</option><option>Ceiling Cloth Hangers</option><option>Iron & Steel Fabrication</option></select></label>
    <label>Your area in Vizag<input required name="area" placeholder="e.g. Arilova, MVP Colony" /></label>
    <button className="button button-gold quote-submit" type="submit">Request a free site visit <span className="link-mark" aria-hidden="true">+</span></button>
    <p className="form-note">Your request opens WhatsApp so we can get back to you quickly.</p>
  </form>
}

export default function SiteHome() {
  const [activeFilter, setActiveFilter] = useState('All work')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    targets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`)
      observer.observe(target)
    })

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const filters = ['All work', 'Invisible Grills', 'Cloth Hangers', 'Gates & Grills']
  const filteredGallery = activeFilter === 'All work' ? galleryItems : galleryItems.filter(item => item.category === activeFilter)
  return <main id="main-content"><a className="skip-link" href="#services">Skip to content</a><div className="scroll-progress" aria-hidden="true" />
    <div className="topline"><span>SECTOR-5, ARILOVA COLONY RD · VISAKHAPATNAM</span><div><a href="mailto:Rajuraje893@gmail.com">Rajuraje893@gmail.com</a><a href={`tel:${phone}`}><Phone size={13} /> +91 80740 63137</a></div></div>
    <header className="site-header">
      <a href="#home" className="brand" aria-label="Invisible Grills, home"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FTIHgMgo0NdabzkFLyvZfQOju2HdG8.png" alt="Invisible Grills — gold and silver monogram emblem" /><span className="brand-wordmark">INVISIBLE GRILLS<span>VIZAG · SAFETY & FABRICATION</span></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="main-navigation" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
        <a href="#services" onClick={() => setMenuOpen(false)}>What we do</a><a href="#about" onClick={() => setMenuOpen(false)}>Why Invisible Grills</a><a href="#our-work" onClick={() => setMenuOpen(false)}>Our work</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a><a className="header-cta" href="#quote" onClick={() => setMenuOpen(false)}>Get a free quote <span className="link-mark" aria-hidden="true">+</span></a>
      </nav>
    </header>
    <section className="hero" id="home"><div className="hero-image" aria-hidden="true" /><div className="hero-shade" /><div className="hero-inner"><div className="eyebrow"><span /> MADE FOR THE WAY YOU LIVE</div><h1>Keep the view.<br /><em>Lose the worry.</em></h1><p>Invisible grills, clever cloth hangers and custom steelwork — thoughtfully made for safer homes across Vizag.</p><div className="hero-actions"><a className="button button-gold" href="#quote">Get your free quote <span className="link-mark" aria-hidden="true">+</span></a><a className="button button-ghost" href={`tel:${phone}`}><Phone size={16} /> Call +91 80740 63137</a></div><div className="hero-proof"><ShieldCheck size={17} /><span>SS316 marine-grade options</span><i /> <span>Free site visits in Vizag</span></div></div><a className="hero-scroll" href="#services"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a><div className="hero-caption"><span className="caption-icon"><ShieldCheck size={25} /></span><div><strong>Protection. Without compromise.</strong><span>Thoughtfully fitted to your space.</span></div></div></section>
    <section className="trust-strip"><div data-reveal><strong>Local to Vizag</strong><span>We know the coast. We build for it.</span></div><div data-reveal><strong>Made to measure</strong><span>A considered fit for your space.</span></div><div data-reveal><strong>Free site visit</strong><span>Honest advice, no obligation.</span></div><div data-reveal><strong>Built with care</strong><span>Quality materials. Neat installation.</span></div></section>
    <section className="services section-wrap" id="services"><div className="section-heading"><div><div className="eyebrow dark-eyebrow">SOLUTIONS FOR EVERY SPACE</div><h2>Good work.<br /><em>For real life.</em></h2></div><p>From a safer balcony to a gate that feels like home, we bring thoughtful design and dependable craftsmanship to every project.</p></div><div className="service-grid">{services.map((item) => <article className="service-card" data-reveal key={item.number}><a className="service-image" href={item.href} aria-label={`Learn about ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /><span className="image-arrow"><span className="link-mark" aria-hidden="true">+</span></span></a><div className="service-copy"><span className="service-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={item.href}>Explore service <span className="link-mark" aria-hidden="true">+</span></a></div></article>)}</div></section>
    <section className="feature-section" id="about"><div className="feature-photo" data-reveal><img src="/vizag-balcony.png" alt="Open apartment balcony protected by fine stainless steel safety cables" loading="lazy" /><div className="photo-note"><span>THE FINER DETAILS</span><strong>Safety that lets the view stay yours.</strong></div></div><div className="feature-copy" data-reveal><div className="eyebrow dark-eyebrow">A LITTLE MORE PEACE OF MIND</div><h2>Made for Vizag.<br /><em>Made to last.</em></h2><p className="feature-intro">Coastal air asks more of the materials around your home. We pair trusted materials with careful installation, so your safety solution feels right from day one.</p><ul className="benefit-list"><li><Check /> SS316 marine-grade cable options for coastal conditions</li><li><Check /> Custom-fitted designs that keep sightlines open</li><li><Check /> Heavy-duty steelwork, measured and made for you</li><li><Check /> Experienced local installation, finished with care</li><li><Check /> Straightforward advice and affordable quotes</li></ul><a className="text-link" href="#quote">Let&apos;s talk about your space <span className="link-mark" aria-hidden="true">+</span></a></div></section>
    <section className="process section-wrap" aria-labelledby="process-heading"><div className="section-heading" data-reveal><div><div className="eyebrow dark-eyebrow">FROM FIRST HELLO TO FINISHING TOUCH</div><h2 id="process-heading">A better home.<br /><em>A simpler process.</em></h2></div><p>Tell us about your space. We’ll help you find a solution that feels right.</p></div><div className="process-grid"><article data-reveal><MapPin /><h3>Let’s see your space</h3><p>Book a free site visit in Vizag. We take a look, listen to your needs and measure up.</p></article><article data-reveal><Sparkles /><h3>Make it your own</h3><p>Explore the materials and finishes, then get a clear quote for your home.</p></article><article data-reveal><ShieldCheck /><h3>Leave it with us</h3><p>We custom fit your chosen solution and take care of the finishing details.</p></article></div></section><section className="service-details section-wrap"><article id="invisible-grills" className="detail-row" data-reveal><div className="detail-number">SAFETY</div><div><h3>Invisible grills, <em>visible peace of mind.</em></h3><p>A discreet barrier for balconies and windows — helping protect children and pets while preserving the open view you love. Ask us about SS316 marine-grade cables, UV-stable fittings and tailored spacing for your home.</p><div className="spec-pills"><span>SS316 options</span><span>Balconies & windows</span><span>Child & pet safety</span><span>Pigeon protection</span></div></div><a className="detail-link" href="#quote" aria-label="Get a quote for invisible grills"><span className="link-mark" aria-hidden="true">+</span></a></article><article id="cloth-hangers" className="detail-row" data-reveal><div className="detail-number">EVERYDAY</div><div><h3>Make room for <em>the everyday.</em></h3><p>Reclaim your floor space with a smooth, easy-to-use ceiling pulley or wall-mounted cloth hanger. Rust-resistant rods and a tidy installation make laundry day feel a little simpler.</p><div className="spec-pills"><span>Pulley & wall mount</span><span>Space-saving</span><span>Rust-resistant rods</span></div></div><a className="detail-link" href="#quote" aria-label="Get a quote for cloth hangers"><span className="link-mark" aria-hidden="true">+</span></a></article><article id="fabrication" className="detail-row" data-reveal><div className="detail-number">FABRICATION</div><div><h3>Steelwork with <em>your name on it.</em></h3><p>From a statement main gate to a clean-lined railing, every piece is measured for your property and made to suit your style. MS and stainless-steel options available.</p><div className="spec-pills"><span>Main gates & safety doors</span><span>Window grills & railings</span><span>MS / SS options</span><span>Sheds</span></div></div><a className="detail-link" href="#quote" aria-label="Get a quote for custom steel fabrication"><span className="link-mark" aria-hidden="true">+</span></a></article></section>
    <section className="gallery section-wrap" id="our-work"><div className="section-heading gallery-heading" data-reveal><div><div className="eyebrow dark-eyebrow">CRAFT, UP CLOSE</div><h2>Made for <em>your home.</em></h2></div><p>Every space is different. Here&apos;s a glimpse of the thoughtful details we bring to the work.</p></div><div className="gallery-filters" role="group" aria-label="Filter project gallery">{filters.map(filter => <button type="button" key={filter} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}<ChevronDown size={13} /></button>)}</div><div className="gallery-grid" key={activeFilter}>{filteredGallery.map(item => <article className="gallery-card" key={item.category}><img src={item.image} alt={item.alt} loading="lazy" /><div><span>{item.category}</span><h3>{item.title}</h3></div></article>)}</div><p className="sr-only" aria-live="polite">{filteredGallery.length} {filteredGallery.length === 1 ? 'project' : 'projects'} shown</p><p className="gallery-note"><Sparkles size={15} /> A few ideas to get you started — ask us to see examples of our recent local installations.</p></section>
    <section className="quote-section" id="quote"><div className="quote-intro" data-reveal><div className="eyebrow">LET&apos;S MAKE YOUR HOME FEEL SAFER</div><h2>Tell us a little.<br /><em>We&apos;ll take it from here.</em></h2><p>Share what you have in mind and we&apos;ll arrange a free site visit anywhere in Vizag. No pressure, just a clear quote and good advice.</p><a href={`tel:${phone}`} className="quote-call"><Phone size={17} /> Prefer a quick call? <strong>+91 80740 63137</strong></a></div><div className="quote-panel" data-reveal><div className="panel-heading"><span>FREE SITE VISIT & QUOTE</span><span>LET’S GET STARTED</span></div><QuoteForm /></div></section>
    <section className="contact-section section-wrap" id="contact"><div className="contact-main" data-reveal><div className="eyebrow dark-eyebrow">COME SAY HELLO</div><h2>Right here in <em>Vizag.</em></h2><p>Local knowledge, personal service and a team that cares about getting the details right.</p><div className="contact-info"><div><MapPin /><span><strong>Visit our neighbourhood</strong>Last Bus Stop, Operation Colony,<br />Sector-5, Arilova Colony Rd, Arilova,<br />Visakhapatnam, Andhra Pradesh</span></div><div><Phone /><span><strong>Call or WhatsApp</strong><a href={`tel:${phone}`}>+91 80740 63137</a></span></div><div><Clock3 /><span><strong>Send us an email</strong><a href="mailto:Rajuraje893@gmail.com">Rajuraje893@gmail.com</a></span></div></div></div><div className="map-wrap" data-reveal><iframe title="Map showing Invisible Grills near Arilova, Visakhapatnam" src="https://maps.google.com/maps?q=Last%20Bus%20Stop%2C%20Operation%20Colony%2C%20Arilova%2C%20Visakhapatnam&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href="https://maps.google.com/?q=Last+Bus+Stop,+Operation+Colony,+Arilova,+Visakhapatnam" target="_blank" rel="noreferrer">Open directions <span className="link-mark" aria-hidden="true">+</span></a></div></section>
    <footer className="site-footer"><div className="footer-top"><a href="#home" className="brand footer-brand"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FTIHgMgo0NdabzkFLyvZfQOju2HdG8.png" alt="Invisible Grills emblem" /><span className="brand-wordmark">INVISIBLE GRILLS<span>VIZAG · SAFETY & FABRICATION</span></span></a><p>Safer homes. Open views.<br />Good work, made local.</p><div className="footer-contact"><a href={`tel:${phone}`}><Phone size={14} /> +91 80740 63137</a><a href="mailto:Rajuraje893@gmail.com">Rajuraje893@gmail.com</a><span>Last Bus Stop, Operation Colony, Sector-5,<br />Arilova Colony Rd, Arilova, Visakhapatnam</span></div><div className="footer-socials" aria-label="Social media"><a href="https://www.facebook.com/profile.php?id=61596869770059" target="_blank" rel="noreferrer" aria-label="Visit us on Facebook"><Facebook /></a><a href="https://www.instagram.com/rr.enterprises20/?hl=en" target="_blank" rel="noreferrer" aria-label="Visit us on Instagram"><Instagram /></a><a href={`https://wa.me/${phone.slice(1)}?text=${encodeURIComponent('Hi, I would like to know more about your services.')}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L.05 24l6.25-1.64a11.94 11.94 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.5-8.41ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.9 9.9 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.93-9.92a9.85 9.85 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.97 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.47-1.75-1.65-2.05-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.03-1.05 2.52s1.08 2.92 1.23 3.12c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" /></svg></a></div><a className="footer-quote" href="#quote">Start a project <span className="link-mark" aria-hidden="true">+</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Invisible Grills · Visakhapatnam</span><span>MADE WITH CARE IN VIZAG <Sparkles size={14} /></span></div></footer>
    <div className="mobile-actions"><a href={`tel:${phone}`} aria-label="Call Invisible Grills"><Phone /></a><a href={`https://wa.me/${phone.slice(1)}?text=${encodeURIComponent('Hi, I would like to know more about your services.')}`} target="_blank" rel="noreferrer" aria-label="Chat with Invisible Grills on WhatsApp"><span className="wa-mark">W</span></a></div>
  </main>
}
