import Image from 'next/image'
import { Award, CircleCheck, MapPin, Target, Eye } from 'lucide-react'
import { PageIntro, Eyebrow, WhyUs, Callout } from '@/components/site-sections'

export const metadata = { title: 'About Us', description: 'Discover the Sree Avani Properties story, our vision, mission, core values, leadership and achievements.' }
const values = [
  ['Trust', 'We build relationships through dependable communication and follow-through.'],
  ['Transparency', 'We share project information clearly and encourage informed decisions.'],
  ['Customer care', 'We listen to each family and support them throughout their property journey.'],
  ['Thoughtful planning', 'We consider access, shared spaces and everyday usability in our developments.'],
  ['Commitment', 'We value long-term relationships and consistent service.'],
  ['Responsibility', 'We encourage customers to review approvals and project details carefully.'],
]
const milestones = [
  ['A foundation of trust', 'Our work starts with straightforward conversations and clear information.'],
  ['Thoughtful developments', 'A growing portfolio brings residential and farm-land opportunities into focus.'],
  ['People at the centre', 'Customer support and long-term relationships remain central to our approach.'],
]
export default function AboutPage() {
  return (
    <main><section className="page-photo-hero"><Image src="/hero-property.png" alt="Illustrative tree-lined residential property development" fill priority sizes="100vw" /><div className="shell page-photo-copy"><Eyebrow>OUR STORY</Eyebrow><h1>Creating opportunities.<br /><em>Building trust.</em></h1><p>A people-first real estate company focused on thoughtful planning, clear communication and lasting relationships.</p></div></section>
    <section className="content-section"><div className="shell intro-grid"><div className="intro-art"><Image src="/community-park.png" alt="Illustrative green community park and landscaped walkways" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: 'cover' }} /></div><div className="intro-copy"><Eyebrow>ABOUT SREE AVANI PROPERTIES</Eyebrow><h2>A Decade of Excellence in Real Estate</h2><p>Sree Avani Properties believes a property decision should begin with confidence. We bring together thoughtfully planned opportunities, considered locations and practical project information so families can explore what feels right for them.</p><p>Our story is shaped by a simple promise: listen carefully, communicate openly and stay focused on the people behind every property decision. We continue to build relationships through customer care, responsible planning and a commitment to making each conversation clear.</p><div className="story-tags"><span>Built on trust</span><span>Planned with purpose</span><span>People first</span></div></div></div></section>
    <section className="stats-band about-stats"><div className="shell stats-grid"><div className="stat"><strong>To be confirmed</strong><span>Year established</span></div><div className="stat"><strong>500+</strong><span>Acres developed</span></div><div className="stat"><strong>5,000+</strong><span>Happy clients</span></div><div className="stat"><strong>4+</strong><span>Projects delivered</span></div></div><p className="shell stats-disclaimer">Company-provided figures; confirm year and verify all metrics before publication.</p></section>
    <section className="section section-muted"><div className="shell"><div className="section-heading"><Eyebrow>OUR PURPOSE</Eyebrow><h2>What moves <em>Avani forward.</em></h2></div><div className="purpose-grid"><article className="purpose-card"><span className="reason-icon"><Eye size={20} /></span><Eyebrow>OUR VISION</Eyebrow><h3>To be a name families trust.</h3><p>To grow as a trusted real estate brand known for thoughtful development, transparent communication and customer confidence.</p></article><article className="purpose-card"><span className="reason-icon"><Target size={20} /></span><Eyebrow>OUR MISSION</Eyebrow><h3>Make every step clearer.</h3><p>To offer well-considered property opportunities with honest information, customer-first service and care for the details that matter.</p></article></div></div></section>
    <section className="section"><div className="shell"><div className="section-heading"><Eyebrow>WHAT WE STAND FOR</Eyebrow><h2>Our Core <em>Values.</em></h2><p>The principles we bring to our projects and every customer conversation.</p></div><div className="reason-grid">{values.map(([value, description]) => <article className="reason" key={value}><span className="reason-icon"><CircleCheck size={20} /></span><h3>{value}</h3><p>{description}</p></article>)}</div></div></section>
    <WhyUs />
    <section className="section section-muted"><div className="shell"><div className="section-heading"><Eyebrow>OUR LEADERSHIP</Eyebrow><h2>Leadership with <em>purpose.</em></h2><p>Meet the people guiding our work and our commitment to customers.</p></div><div className="leadership-card"><div className="team-placeholder"><span>RR</span></div><div><Eyebrow>MANAGING DIRECTOR</Eyebrow><h3>Raghavendra Rao</h3><p>Guiding Sree Avani Properties with a focus on customer relationships, thoughtful planning and responsible growth.</p></div></div></div></section>
    <section className="section"><div className="shell"><div className="section-heading"><Eyebrow>OUR JOURNEY</Eyebrow><h2>Milestones &amp; <em>Achievements.</em></h2><p>A look at the commitments shaping Sree Avani Properties.</p></div><div className="milestone-grid">{milestones.map(([title, description]) => <article className="milestone" key={title}><span className="reason-icon"><Award size={20} /></span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="section section-muted"><div className="shell commitment"><div><Eyebrow>OFFICE LOCATION</Eyebrow><h2>Visit or get in touch.</h2></div><div className="map-placeholder"><div><span className="reason-icon"><MapPin size={20} /></span><p>Office address and map location to be updated by the company.</p></div></div></div></section>
    <Callout /></main>
  )
}
