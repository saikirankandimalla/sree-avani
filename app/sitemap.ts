import type { MetadataRoute } from 'next'
import { cms, getPublishedProjects } from '@/lib/cms'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://sreeavaniproperties.com'
  const projects = await getPublishedProjects()
  const routes = ['', '/about', '/projects', '/blog', '/contact', '/privacy', '/terms', ...projects.map((project) => `/projects/${project.slug}`)]
  const posts = await cms.getEntries('blog')
  return [...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })), ...posts.filter((post) => post.data.status === 'published').map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(post.data.date || Date.now()) }))]
}
