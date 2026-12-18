import { PageIntro, ProjectGrid, Callout } from '@/components/site-sections'

export const metadata = { title: 'Our Projects', description: 'Explore Fortune Highway, Yadadri Farms and Sai Balaji Enclave, with project information transcribed from supplied material.' }

export default function ProjectsPage() {
  return <main><PageIntro eyebrow="EXPLORE OUR DEVELOPMENTS" title="Our projects" description="Explore the current project profiles and request verified documents and availability information from our team." /><section className="content-section"><div className="shell"><ProjectGrid /><p className="warning-note" style={{ marginTop: 24 }}>Project details are transcribed from supplied promotional material and have not been independently verified. Confirm approvals, location, pricing and all project details directly with the company.</p></div></section><Callout /></main>
}
