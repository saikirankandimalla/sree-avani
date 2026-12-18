import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, MapPin, MoveUpRight, ShieldCheck, Trees, Handshake, Headset, Ruler, CircleCheck } from 'lucide-react'
import { siFacebook, siInstagram } from 'simple-icons'
import { getPublishedProjects } from '@/lib/cms'

const socialPlatforms = [
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: siInstagram },
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: siFacebook },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: null },
]

type ProjectEntry = Awaited<ReturnType<typeof getPublishedProjects>>[number]

export function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow"><span />{children}</p> }

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-intro shell"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></section>
}

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return <article className="project-card">
    <Link href={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.title}`}>
      <Image src={project.data.image || '/project-plots.png'} alt={project.data.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" className="project-image" />
      <span className="status-badge">{project.data.projectStatus}</span>
    </Link>
    <div className="project-card-body">
      <p className="project-location"><MapPin size={15} />{project.data.location}</p>
      <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
      <p className="project-description">{project.data.description}</p>
      <ul className="highlight-list">{project.data.highlights.map((item) => <li key={item}><CircleCheck size={15} />{item}</li>)}</ul>
      <div className="card-actions"><Link className="text-link" href={`/projects/${project.slug}`}>View project <ArrowRight size={16} /></Link><Link className="text-link red-link" href={`/contact?interest=${encodeURIComponent(project.title)}`}>Enquire <ArrowUpRight size={15} /></Link></div>
    </div>
  </article>
}

export async function ProjectGrid({ items }: { items?: ProjectEntry[] }) {
  const projects = items ?? await getPublishedProjects()
  return <div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
}

const reasons = [
  { icon: Handshake, title: 'Customer-first service', text: 'Clear conversations and support at every step.' },
  { icon: Ruler, title: 'Thoughtful planning', text: 'Layouts designed with access and usability in mind.' },
  { icon: MapPin, title: 'Location-led choices', text: 'Explore opportunities in growing Telangana locations.' },
  { icon: ShieldCheck, title: 'Transparent details', text: 'Project information presented with care and clarity.' },
  { icon: Trees, title: 'Quality infrastructure', text: 'A considered approach to roads and shared spaces.' },
  { icon: Headset, title: 'Dedicated support', text: 'A responsive team to help you find the right details.' },
]

export function WhyUs() {
  return <section className="section section-muted"><div className="shell"><div className="section-heading"><Eyebrow>THE SREE AVANI APPROACH</Eyebrow><h2>Why choose <em>Avani?</em></h2><p>Thoughtful planning, transparent conversations and a team committed to supporting your property journey.</p></div><div className="reason-grid">{reasons.map(({ icon: Icon, title, text }) => <article className="reason" key={title}><span className="reason-icon"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
}

export function Callout() {
  return <section className="cta-band"><div className="shell cta-inner"><div><Eyebrow>YOUR NEXT CHAPTER</Eyebrow><h2>Let’s find the right property for you.</h2><p>Talk to our team about project information or arranging a site visit.</p></div><div className="cta-buttons"><Link className="button button-white" href="/contact">Contact our team <MoveUpRight size={17} /></Link><a className="button button-outline-white" href="https://wa.me/?text=Hello%20Sree%20Avani%20Properties%2C%20I%E2%80%99d%20like%20to%20know%20more%20about%20your%20projects." target="_blank" rel="noreferrer">WhatsApp us <MoveUpRight size={17} /></a></div></div></section>
}

export async function SiteFooter() {
  const projects = await getPublishedProjects()
  return <footer className="site-footer"><div className="shell footer-grid"><div className="footer-brand"><Link href="/" className="brand"><span className="brand-mark"><img src="/sree-avani-mark.png" alt="Sree Avani Properties logo" /></span><span className="brand-copy"><strong>SREE AVANI</strong><small>PROPERTIES</small></span></Link><p>Thoughtfully planned property opportunities, built on transparent communication and lasting relationships.</p><div className="social-links" aria-label="Social media">{socialPlatforms.map(({ name, href, icon }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>{icon ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg> : <span className="linkedin-mark" aria-hidden="true">in</span>}</a>)}</div><p className="social-note">Add your official profile links before launch.</p></div><div><h3>Explore</h3><Link href="/about">About us</Link><Link href="/projects">Our projects</Link><Link href="/blog">Property insights</Link><Link href="/contact">Contact</Link></div><div><h3>Projects</h3>{projects.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.title}</Link>)}</div><div><h3>Get in touch</h3><p>Hyderabad, Telangana<br />Contact information to be updated</p><Link className="footer-cta" href="/contact">Send an enquiry <ArrowRight size={15} /></Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Sree Avani Properties</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms &amp; disclaimer</Link></div><span>Project details subject to confirmation.</span></div></footer>
}
