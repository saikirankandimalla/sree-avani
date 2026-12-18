import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Download, MapPin, CircleCheck } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Callout, ProjectGrid } from '@/components/site-sections'
import { ProjectGallery } from '@/components/project-gallery'
import { getPublishedProject, getPublishedProjects } from '@/lib/cms'

export async function generateStaticParams() {
  const projects = await getPublishedProjects()
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getPublishedProject(slug)
  return project ? {
    title: project.title,
    description: project.data.description,
    alternates: { canonical: `/projects/${project.slug}` },
  } : {}
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getPublishedProject(slug)
  if (!project) notFound()
  const otherProjects = (await getPublishedProjects()).filter((item) => item.slug !== project.slug)
  const image = project.data.image || '/project-plots.png'

  return <main>
    <section className="detail-hero"><Image src={image} alt={project.data.imageAlt} fill priority sizes="100vw" /><div className="shell detail-hero-content"><p className="eyebrow"><span />{project.data.projectStatus}</p><h1>{project.title}</h1><p><MapPin size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> {project.data.location}</p><div className="hero-buttons"><Link className="button" href={`/contact?interest=${encodeURIComponent(project.title)}`}>Enquire about this project <ArrowRight size={16} /></Link><a className="button button-outline-white" href={`/api/brochure/${project.slug}`} download><Download size={16} />Download brochure</a></div></div></section>
    <section className="section"><div className="shell detail-body"><div><p className="eyebrow"><span />PROJECT OVERVIEW</p><h2>{project.data.description}</h2><div className="project-content"><Content markdown={project.body} /></div><div className="warning-note">Project information is transcribed from supplied promotional material and is not independently verified. Confirm approvals, title, location, pricing, availability and facility status with official records and qualified advisers.</div></div><aside className="detail-aside"><h3>Project information</h3><dl><div><dt>Location</dt><dd>{project.data.location}</dd></div><div><dt>Project type</dt><dd>{project.data.projectType}</dd></div><div><dt>Status</dt><dd>{project.data.projectStatus}</dd></div></dl></aside></div></section>
    <section className="section section-muted"><div className="shell"><div className="section-heading"><p className="eyebrow"><span />PROJECT HIGHLIGHTS</p><h2>Project features &amp; <em>details.</em></h2><p>Highlights are transcribed from the supplied project material. Confirm the current status and official documents directly with the company.</p></div><ul className="feature-list">{project.data.highlights.map((feature) => <li key={feature}><CircleCheck size={18} />{feature}</li>)}</ul></div></section>
    <section className="section"><div className="shell"><div className="section-heading"><p className="eyebrow"><span />PROJECT GALLERY</p><h2>Visualise the <em>possibilities.</em></h2><p>Illustrative images supplied for the website and intended to be replaced with actual project photography.</p></div><ProjectGallery /></div></section>
    <section className="section section-muted"><div className="shell detail-body"><div><div className="section-heading"><p className="eyebrow"><span />LOCATION &amp; CONNECTIVITY</p><h2>Explore the <em>location.</em></h2><p>Distances and travel times shown in project material have not been independently verified. Contact the company for directions and current site-visit arrangements.</p></div></div><div className="map-placeholder"><div><MapPin size={30} /><p>Map location to be added once verified.<br />{project.data.location}</p></div></div></div></section>
    <section className="section"><div className="shell"><div className="section-heading"><p className="eyebrow"><span />RELATED DEVELOPMENTS</p><h2>Explore other <em>projects.</em></h2></div><ProjectGrid items={otherProjects} /></div></section><Callout />
  </main>
}
