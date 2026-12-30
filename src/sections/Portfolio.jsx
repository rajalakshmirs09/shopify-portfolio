import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import Lenis from 'lenis'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDown, ArrowUpRight, BarChart3, Braces, Check, ChevronRight, Download, Layers3, Linkedin, LoaderCircle, Mail, MapPin, Menu, PanelsTopLeft, Send, ShoppingBag, Sparkles, Workflow, X, Zap } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { experience, projects, skillGroups } from '../data/portfolio'
import { submitContactForm } from '../utils/contactForm'

const nav = ['About', 'Projects', 'Skills', 'Experience', 'Services', 'Contact']
const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .7, ease: [.16, 1, .3, 1] } }
const contactInfo = {
  email: 'rajalakshmirs09@gmail.com',
  location: 'Madurai, Tamil Nadu, India',
  linkedIn: 'https://www.linkedin.com/in/rajalakshmi-g-j',
}

function Navbar() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false), [active, setActive] = useState('home')
  useEffect(() => { const onScroll = () => setScrolled(scrollY > 30); onScroll(); addEventListener('scroll', onScroll); const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -55%' }); document.querySelectorAll('section[id]').forEach(el => observer.observe(el)); return () => { removeEventListener('scroll', onScroll); observer.disconnect() } }, [])
  return <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}><nav className="nav-inner" aria-label="Main navigation"><a className="brand" href="#home" aria-label="Raji home"><span>R</span> Raji.dev</a><div className="nav-links">{nav.map(item => <a className={active === item.toLowerCase() ? 'active' : ''} href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}</div><a className="nav-button" href="#contact">Let's talk <ArrowUpRight size={15} /></a><button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button></nav><AnimatePresence>{open && <><motion.button className="drawer-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ ease: [.16, 1, .3, 1] }}><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button><span>Navigate</span>{nav.map((item, i) => <a href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} key={item}><small>0{i + 1}</small>{item}<ArrowUpRight /></a>)}</motion.aside></>}</AnimatePresence></header>
}

function SectionHeading({ index, label, title, copy }) { return <motion.header className="section-heading" {...reveal}><div><span>{index}</span><span>{label}</span></div><h2>{title}</h2>{copy && <p>{copy}</p>}</motion.header> }

function Hero() {
  const ref = useRef(null), reduce = useReducedMotion(), mx = useMotionValue(0), my = useMotionValue(0), x = useSpring(mx, { stiffness: 55, damping: 20 }), y = useSpring(my, { stiffness: 55, damping: 20 })
  const move = (event) => { if (reduce || !ref.current) return; const rect = ref.current.getBoundingClientRect(); mx.set((event.clientX - rect.left - rect.width / 2) / 25); my.set((event.clientY - rect.top - rect.height / 2) / 25) }
  const badges = ['Liquid', 'Shopify Flow', 'Theme Customization', 'Performance Optimization', 'Responsive Design', 'App Integration']
  return <section id="home" className="hero shopify-hero" ref={ref} onPointerMove={move}>
    <div className="hero-grid" /><div className="hero-glow" /><div className="particles" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
    <div className="hero-content">
      <motion.div className="shopify-label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}><span className="shopify-mark">S</span> Shopify Frontend Developer</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 42 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .06, ease: [.16, 1, .3, 1] }}>Building Premium<br /><em>Shopify Experiences</em><br />That Convert.</motion.h1>
      <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .18 }}>I build scalable Shopify themes, custom Liquid components, responsive storefronts and high-performing ecommerce experiences focused on speed, maintainability and conversion.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .3 }}><a href="#projects" className="primary-button">View Shopify Projects <ArrowDown /></a><a href="/Rajalakshmi-G-Resume.pdf" download className="resume-button">Download Resume <Download /></a></motion.div>
      <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .46 }}><span><b>2+</b> years building</span><span><b>3</b> live Shopify stores</span><span><b>4</b> industries shown</span></motion.div>
    </div>
    <motion.div className="commerce-workspace" style={{ x, y }} initial={{ opacity: 0, scale: .9, rotateY: 8 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 1.05, delay: .12, ease: [.16, 1, .3, 1] }} aria-label="Shopify development workspace illustration">
      <div className="workspace-halo" />
      <div className="workspace-window">
        <div className="workspace-top"><div><i /><i /><i /></div><span>Raji / Shopify workspace</span><b>Live</b></div>
        <div className="workspace-body">
          <aside><span className="shopify-mark">S</span>{['Store', 'Products', 'Collections', 'Themes'].map((item, i) => <i className={i === 3 ? 'selected' : ''} key={item}><span />{item}</i>)}</aside>
          <div className="theme-editor"><header><div><PanelsTopLeft /> Theme editor</div><span>Save</span></header><nav><i className="active">Homepage</i><i>Product</i><i>Collection</i></nav><div className="store-canvas"><small>NEW COLLECTION · 2026</small><h3>Made for<br />everyday rituals.</h3><button>Shop collection</button><div className="product-shapes"><i /><i /><i /></div></div></div>
        </div>
      </div>
      <motion.div className="workspace-card liquid-card" animate={reduce ? {} : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity }}><header><Braces /> product-card.liquid <span>•••</span></header><code><i>{'{{ product.title }}'}</i><br />{'{% if product.available %}'}<br /><b> Add to cart</b><br />{'{% endif %}'}</code></motion.div>
      <motion.div className="workspace-card analytics-card" animate={reduce ? {} : { y: [0, 6, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><header><BarChart3 /> Storefront proof</header><strong>3 live stores</strong><span>+ 1 freelance B2B website</span><div className="mini-chart">{[34, 48, 42, 66, 59, 82, 92].map((h, i) => <i style={{ height: `${h}%` }} key={i} />)}</div></motion.div>
      <motion.div className="flow-card" animate={reduce ? {} : { x: [0, 5, 0] }} transition={{ duration: 5, repeat: Infinity }}><Workflow /><span><b>Shopify Flow</b>Automation active</span><i /></motion.div>
      <div className="workspace-badges">{badges.map((badge, i) => <motion.span initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .55 + i * .06 }} key={badge}>{badge}</motion.span>)}</div>
    </motion.div>
    <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown /></a><div className="hero-index">SHOPIFY / FRONTEND / 26</div>
  </section>
}

function About() { return <section id="about" className="section"><SectionHeading index="01" label="About" title="Shopify expertise, shaped through real storefronts." /><div className="about-layout"><motion.p className="about-lead" {...reveal}>I build Shopify experiences around <em>clarity, responsiveness,</em> and conversion.</motion.p><motion.div className="about-copy" {...reveal}><p>Over 2 years of experience building modern Shopify storefronts, customizing themes and creating responsive ecommerce experiences using Liquid, JavaScript and modern frontend technologies — 3 live Shopify stores and a recent freelance B2B website.</p><a href="#experience">More about my experience <ChevronRight /></a></motion.div><div className="stats">{[['2+', 'Years experience'], ['3', 'Live Shopify stores'], ['4', 'Industries shown']].map(([n, l]) => <motion.div {...reveal} key={l}><b>{n}</b><span>{l}</span></motion.div>)}</div></div></section> }

function ProjectPreviewImage({ src, title }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  if (failed) return <div className="project-image-fallback" role="img" aria-label={`${title} preview unavailable`}><span>{title.charAt(0)}</span><small>Project preview</small><strong>{title}</strong><p>Preview temporarily unavailable.</p></div>

  return <div className={`project-image-shell ${loaded ? 'is-loaded' : ''}`}><div className="project-image-skeleton" aria-hidden="true"><i /><i /><i /></div><img src={src} alt={`${title} website screenshot`} loading="lazy" decoding="async" width="1900" height="930" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} /></div>
}

function Projects() { return <section id="projects" className="section projects-section"><SectionHeading index="02" label="Selected work" title="Selected Projects" copy="Three live Shopify stores I have built and customized with Liquid, JavaScript and CSS — plus a recent freelance B2B website." /><div className="projects-list real-projects">{projects.map((project, i) => <motion.article className={`project-card real-project tone-${project.tone}`} {...reveal} key={project.title}>
  <div className="project-preview"><span className="project-number">0{i + 1}</span><span className="project-status"><i />{project.status}</span><div className="preview-window"><div className="window-top"><div><i /><i /><i /></div><span>{new URL(project.url).hostname.replace('www.', '')}</span><b>↗</b></div><ProjectPreviewImage src={project.image} title={project.title} /></div><div className="preview-glass"><span>{project.kind || 'Shopify storefront'}</span><b>{project.industry}</b></div></div>
  <div className="project-details"><span>{project.industry}</span><h3>{project.title}</h3><p>{project.description}</p><div className="responsibilities"><small>Contribution</small><ul>{project.responsibilities.map(item => <li key={item}><Check />{item}</li>)}</ul></div><div className="tech-row">{project.tags.map(t => <b key={t}>{t}</b>)}</div><div className="project-actions">{<motion.a whileHover={{ scale: 1.035 }} whileTap={{ scale: .97 }} href={project.url} target="_blank" rel="noreferrer">{project.urlLabel || 'Visit Store'} <ArrowUpRight /></motion.a>}</div></div>
</motion.article>)}</div></section> }

function Skills() { const [active, setActive] = useState(0); return <section id="skills" className="section"><SectionHeading index="03" label="Capabilities" title="A versatile toolkit, applied with intent." /><div className="skills-layout"><div className="skill-tabs" role="tablist">{skillGroups.map((g, i) => <button role="tab" aria-selected={active === i} onClick={() => setActive(i)} key={g.name}><span>0{i + 1}</span>{g.name}<ChevronRight /></button>)}</div><AnimatePresence mode="wait"><motion.div className="skill-panel" key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}><div><span>{skillGroups[active].eyebrow}</span><h3>{skillGroups[active].headline}</h3><p>{skillGroups[active].copy}</p></div><div className="skill-pills">{skillGroups[active].items.map((item, i) => <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .05 }} key={item}>{item}</motion.span>)}</div></motion.div></AnimatePresence></div></section> }

function Experience() { return <section id="experience" className="section"><SectionHeading index="04" label="Experience" title="The path so far." /><div className="timeline">{experience.map((item, i) => <motion.article {...reveal} key={item.role}><span className="timeline-date">{item.year}</span><div className="timeline-mark"><i>{i === 0 && <b />}</i></div><div><span>{item.company}</span><h3>{item.role}</h3><p>{item.text}</p></div></motion.article>)}</div></section> }

const services = [{ icon: ShoppingBag, title: 'Shopify storefronts', copy: 'Theme customization and ecommerce experiences designed around clear shopping journeys.' }, { icon: Layers3, title: 'Liquid development', copy: 'Reusable theme sections, product templates and collection experiences built for maintainability.' }, { icon: Sparkles, title: 'Responsive ecommerce UI', copy: 'Polished interfaces that remain intuitive and consistent across screen sizes.' }, { icon: Zap, title: 'Performance optimization', copy: 'Focused storefront improvements supporting speed, usability and conversion.' }]
function Services() { return <section id="services" className="section"><SectionHeading index="05" label="Services" title="From first idea to final polish." /><div className="service-grid">{services.map((s, i) => <motion.article {...reveal} whileHover={{ y: -8 }} key={s.title}><span>0{i + 1}</span><s.icon /><h3>{s.title}</h3><p>{s.copy}</p><ArrowUpRight className="service-arrow" /></motion.article>)}</div></section> }

function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const submit = async (data) => {
    try {
      await submitContactForm(data)
      toast.success("Thank you for reaching out.\nI'll get back to you as soon as possible.")
      reset()
    } catch (error) {
      console.error('Contact form submission failed:', error)
      toast.error('Something went wrong.\nPlease try again later.')
    }
  }
  return <section id="contact" className="section contact"><div className="contact-intro"><div className="availability"><i /> Open to remote Shopify / e-commerce contract & part-time work · Madurai, India (IST) · async-friendly</div><h2>Have an idea?<br /><em>Let's give it form.</em></h2><p>Tell me about the opportunity, the challenge, or simply where you'd like to begin.</p><div className="contact-details"><a href={`mailto:${contactInfo.email}`}><Mail /> {contactInfo.email}</a><a href={contactInfo.linkedIn} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a><span><MapPin /> {contactInfo.location}</span></div></div><motion.form {...reveal} name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit(submit)} noValidate aria-label="Contact form"><input type="hidden" name="form-name" value="contact" /><p hidden><label>Don’t fill this out if you’re human: <input name="bot-field" {...register('bot-field')} /></label></p>
    <div className="contact-form-row"><label htmlFor="contact-name">Name<input id="contact-name" placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} {...register('name', { required: 'Please share your name', validate: value => value.trim().length > 0 || 'Please share your name' })} />{errors.name && <small id="contact-name-error" role="alert">{errors.name.message}</small>}</label><label htmlFor="contact-company">Company <span>(optional)</span><input id="contact-company" placeholder="Company name" autoComplete="organization" {...register('company')} /></label></div>
    <label htmlFor="contact-email">Email<input id="contact-email" type="email" placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} {...register('email', { required: 'Please share your email', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' } })} />{errors.email && <small id="contact-email-error" role="alert">{errors.email.message}</small>}</label>
    <label htmlFor="contact-subject">Subject<input id="contact-subject" placeholder="What would you like to discuss?" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'contact-subject-error' : undefined} {...register('subject', { required: 'Please add a subject', validate: value => value.trim().length > 0 || 'Please add a subject' })} />{errors.subject && <small id="contact-subject-error" role="alert">{errors.subject.message}</small>}</label>
    <label htmlFor="contact-message">Message<textarea id="contact-message" rows={5} placeholder="Tell me about the role, project or opportunity..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} {...register('message', { required: 'Please write a message', validate: value => value.trim().length > 0 || 'Please write a message' })} />{errors.message && <small id="contact-message-error" role="alert">{errors.message.message}</small>}</label>
    <button className="primary-button" disabled={isSubmitting} aria-busy={isSubmitting}>{isSubmitting ? <><LoaderCircle className="submit-spinner" /> Sending message…</> : <>Send message <Send /></>}</button>
  </motion.form></section>
}

function Footer() {
  return <footer><a className="brand" href="#home" aria-label="Raji.dev home"><span>R</span> Raji.dev</a><p>Designed &amp; Built by Rajalakshmi · © 2026</p><a href="#home">Back to top <ArrowUpRight /></a></footer>
}

function Testimonial() { return <section className="section testimonial"><span>Development approach</span><motion.blockquote {...reveal}>“Every Shopify customization should make the storefront easier to shop, easier to maintain and ready to perform across devices.”</motion.blockquote><div><i>R</i><p><b>Raji</b><span>Shopify Frontend Developer</span></p></div></section> }

export default function Portfolio() { const reduce = useReducedMotion(); useEffect(() => { if (reduce) return undefined; const lenis = new Lenis({ duration: 1.05, smoothWheel: true }); let id = 0; const loop = (time) => { lenis.raf(time); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop); return () => { cancelAnimationFrame(id); lenis.destroy() } }, [reduce]); return <><Navbar /><main><Hero /><About /><Projects /><Skills /><Experience /><Services /><Testimonial /><Contact /></main><Footer /><Toaster theme="dark" position="bottom-right" richColors closeButton /></> }
