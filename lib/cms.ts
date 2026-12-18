import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedProjects() {
  return (await cms.getEntries('projects'))
    .filter((project) => project.data.status === 'published')
    .sort((left, right) => left.data.sortOrder - right.data.sortOrder)
}

export async function getPublishedProject(slug: string) {
  const project = await cms.getEntry('projects', slug)
  return project?.data.status === 'published' ? project : null
}
