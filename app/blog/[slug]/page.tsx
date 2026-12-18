import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'
import { Callout } from '@/components/site-sections'
import { ShareArticle } from '@/components/share-article'
export async function generateStaticParams() { const entries = await cms.getEntries('blog'); return entries.filter((entry) => entry.data.status === 'published').map((entry) => ({ slug: entry.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const post = await cms.getEntry('blog', slug); return post && post.data.status === 'published' ? { title: post.title, description: post.data.description, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { type: 'article', title: post.title, description: post.data.description, images: [post.data.image || '/project-plots.png'] } } : {} }
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = await cms.getEntry('blog', slug); if (!post || post.data.status !== 'published') notFound()
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.data.description, datePublished: post.data.date, image: post.data.image || '/project-plots.png', author: { '@type': 'Organization', name: 'Sree Avani Properties' } }
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><div className="shell breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/blog">Insights</Link><span>/</span><span>{post.title}</span></div><article className="shell"><div className="page-intro" style={{ paddingTop: 25 }}><p className="eyebrow"><span />{post.data.category} · {String(post.data.date)}</p><h1>{post.title}</h1><p>{post.data.description}</p></div><div className="shell article-share-row"><ShareArticle /></div><div style={{ position: 'relative', height: 390, marginBottom: 35 }}><Image src={post.data.image || '/project-plots.png'} alt={`Illustration for ${post.title}`} fill priority sizes="(max-width: 700px) 100vw, 1200px" style={{ objectFit: 'cover' }} /></div><div className="prose"><Content markdown={post.body} /><p className="warning-note">This article is general information, not legal, investment or property-specific advice. Confirm project facts, approvals and documents with the relevant authorities and the company.</p></div></article><Callout /></main>
}
