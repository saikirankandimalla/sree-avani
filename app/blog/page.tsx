import Image from 'next/image'
import Link from 'next/link'
import { cms } from '@/lib/cms'
import { PageIntro, Callout } from '@/components/site-sections'
export const metadata = { title: 'Real Estate Insights & Property Guides', description: 'Property guides and real estate insights from Sree Avani Properties.' }
export default async function BlogPage() {
  const entries = await cms.getEntries('blog')
  const articles = entries.filter((entry) => entry.data.status === 'published').sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))
  return <main><PageIntro eyebrow="PROPERTY KNOWLEDGE" title="Real estate insights & property guides" description="Explore practical guides to property layouts, approvals and informed land purchases." /><section className="content-section"><div className="shell blog-grid">{articles.map((article) => <article className="blog-card" key={article.slug}><Link href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}><Image src={article.data.image || '/project-plots.png'} alt={`Illustration for ${article.title}`} fill sizes="(max-width: 700px) 100vw, 33vw" /></Link><div className="blog-card-body"><span className="blog-meta">{article.data.category} · {String(article.data.date)}</span><h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.data.description}</p><Link className="inline-link" href={`/blog/${article.slug}`}>Read guide <span aria-hidden="true">→</span></Link></div></article>)}</div>{articles.length === 0 && <p className="shell">New property guides will be published soon.</p>}</section><Callout /></main>
}
