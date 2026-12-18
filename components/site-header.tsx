'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const logo = '/sree-avani-mark.png'
const projects = [
  { title: 'Fortune Highway', href: '/projects/fortune-highway-raigiri' },
  { title: 'Yadadri Farms', href: '/projects/yadadri-farms-peddakandukur' },
  { title: 'Sai Balaji Enclave', href: '/projects/sai-balaji-enclave-mall-town' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link href="/" className="brand" aria-label="Sree Avani Properties home">
          <span className="brand-mark"><img src={logo} alt="Sree Avani Properties logo" /></span>
          <span className="brand-copy"><strong>SREE AVANI</strong><small>PROPERTIES</small></span>
        </Link>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
          <div className="nav-projects" onMouseEnter={() => setProjectsOpen(true)} onMouseLeave={() => setProjectsOpen(false)}>
            <button aria-expanded={projectsOpen} onClick={() => setProjectsOpen(!projectsOpen)}>Projects <ChevronDown size={15} /></button>
            <div className={`project-menu ${projectsOpen ? 'is-open' : ''}`}>
              <Link href="/projects" onClick={() => setOpen(false)}>All Projects</Link>
              {projects.map((project) => <Link key={project.href} href={project.href} onClick={() => setOpen(false)}>{project.title}</Link>)}
            </div>
          </div>
          <Link href="/blog" onClick={() => setOpen(false)}>Insights</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link className="button button-small" href="/contact?interest=Site%20Visit" onClick={() => setOpen(false)}>Book a Site Visit <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  )
}
