import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { HeroMedia } from '@/components/hero-media'
import { Callout, Eyebrow, ProjectGrid, WhyUs } from '@/components/site-sections'
import { cms, getPublishedProjects } from '@/lib/cms'

const faqs = [
  ['What is Sree Avani Properties?', 'Sree Avani Properties focuses on thoughtfully planned property opportunities, transparent communication and long-term customer relationships.'],
  ['What ongoing projects are available?', 'Current project profiles include Fortune Highway at Raigiri, Yadadri Farms at Peddakandukur and Sai Balaji Enclave at Mall Town. Please contact our team for current status and availability.'],
  ['What is a DTCP-approved layout?', 'DTCP approval refers to approval under the relevant state planning authority. Please verify the applicable approval document and project details directly before making a purchase decision.'],
  ['How can I schedule a site visit?', 'Use the contact form to request a site visit and our team can follow up using your preferred contact method.'],
  ['Where are your projects located?', 'Current profiles cover Raigiri, Peddakandukur and Mall Town in Telangana. Confirm exact directions and project particulars with the company.'],
  ['How can I get complete project details?', 'Open the project page or contact our team to request available plans, approval information and other project documents.'],
  ['How can I contact your sales team?', 'Submit an enquiry through the contact page. Phone and email details will be added when verified by the company.'],
]

export default async function HomePage() {
  const [reviews, projects] = await Promise.all([
    cms.getEntries('reviews').then((entries) => entries.filter((review) => review.data.status === 'published')),
    getPublishedProjects(),
  ])
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Sree Avani Properties', url: process.env.NEXT_PUBLIC_SITE_URL || 'https://sreeavaniproperties.com', logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sreeavaniproperties.com'}/sree-avani-mark.png` }
  const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    <section className="hero" aria-label="Sree Avani Properties introduction"><HeroMedia /><div className="shell hero-content"><Eyebrow>PROPERTY OPPORTUNITIES IN TELANGANA</Eyebrow><h1>Find your place.<br /><em>Build your future.</em></h1><p className="hero-copy">Discover thoughtfully planned developments, promising locations and property opportunities with Sree Avani Properties.</p><div className="hero-buttons"><Link className="button" href="/projects">Explore our projects <ArrowRight size={17} /></Link><Link className="button button-outline-white" href="/contact?interest=Site%20Visit">Book a site visit <ArrowUpRight size={17} /></Link></div><div className="hero-note"><span />Every project detail should be independently confirmed.</div></div></section>
    <section className="section" id="home-intro"><div className="shell intro-grid"><div className="intro-art"><Image src="/community-park.png" alt="Illustrative landscaped community park and walking path" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: 'cover' }} /><div className="image-caption"><strong>Built around trust</strong><span>People-first property conversations</span></div></div><div className="intro-copy"><Eyebrow>ABOUT SREE AVANI PROPERTIES</Eyebrow><h2>Building trust. Creating better property opportunities.</h2><p>Sree Avani Properties is focused on developing thoughtfully planned property opportunities that bring together location, accessibility and customer confidence.</p><p>Our approach is built around transparent communication, quality planning and long-term relationships.</p><Link className="inline-link" href="/about">Learn more about us <ArrowRight size={16} /></Link></div></div></section>
    <section className="section section-muted"><div className="shell"><div className="section-topline"><div className="section-heading"><Eyebrow>FIND YOUR NEXT PLACE</Eyebrow><h2>Explore our <em>projects.</em></h2><p>Discover developments designed around your future. Project imagery is illustrative and may not depict actual site conditions.</p></div><Link className="inline-link" href="/projects">View all projects <ArrowRight size={16} /></Link></div><ProjectGrid items={projects} /></div></section>
    <WhyUs />
    <section className="section family-reviews"><div className="shell"><div className="section-heading"><Eyebrow>CLIENT SUCCESS</Eyebrow><h2>Stories from our <em>clients.</em></h2><p>Firsthand experiences help families learn what a property journey can look like. The sample reviews below are placeholders, not real endorsements.</p></div>{reviews.length ? <div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.slug}>{review.data.isSample && <span className="review-sample-label">Sample review · replace before launch</span>}<div className="review-quote"><Content markdown={review.body} /></div><p className="review-author"><strong>{review.data.customerName || review.title}</strong>{review.data.location && <span>{review.data.location}</span>}</p></article>)}</div> : <div className="review-empty"><strong>Customer reviews are being prepared.</strong><p>Approved family reviews will appear here soon.</p></div>}<p className="review-disclaimer">The 5,000+ figure is company-provided and should be independently verified before public launch.</p></div></section>
    <section className="stats-band"><div className="shell stats-grid"><div className="stat"><strong>5,000+</strong><span>Happy customers*</span></div><div className="stat"><strong>500+</strong><span>Acres developed*</span></div><div className="stat"><strong>6+</strong><span>Years of experience*</span></div></div><p className="shell" style={{ marginTop: 13, color: '#77726d', fontSize: 11, textAlign: 'center' }}>*Company-provided figures. To be verified before public launch.</p></section>
    <section className="section section-muted"><div className="shell commitment"><div><Eyebrow>OUR COMMITMENT</Eyebrow><h2>Your trust is our foundation.</h2></div><div><p>We are committed to customer satisfaction, transparent property information and thoughtfully planned developments. We believe a better property journey begins with clear answers and continues through dependable support.</p><p>Our team works to build long-term relationships by helping customers understand each opportunity and the information available before they take their next step.</p></div></div></section>
    <section className="section"><div className="shell"><div className="section-heading"><Eyebrow>HERE TO HELP</Eyebrow><h2>Frequently asked <em>questions.</em></h2><p>Helpful starting points for exploring a property opportunity.</p></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <Callout />
  </main>
}
