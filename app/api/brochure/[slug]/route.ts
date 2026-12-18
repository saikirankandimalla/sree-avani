import { getPublishedProject } from '@/lib/cms'

function escapePdfText(value: string) {
  return value.normalize('NFKD').replace(/[^\x20-\x7E]/g, '').replace(/[\\()]/g, '\\$&')
}

function wrapLines(value: string, maxLength = 78) {
  const words = value.split(/\s+/)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    if (current && `${current} ${word}`.length > maxLength) {
      lines.push(current)
      current = word
    } else {
      current = current ? `${current} ${word}` : word
    }
  }
  if (current) lines.push(current)
  return lines
}

function createBrochurePdf(lines: string[]) {
  const content = lines.map((line, index) => {
    const y = 770 - index * 28
    const size = index === 0 ? 24 : index === 1 ? 17 : 11
    return `BT /F1 ${size} Tf 54 ${y} Td (${escapePdfText(line)}) Tj ET`
  }).join('\n')
  const stream = Buffer.from(content, 'ascii')
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${content}\nendstream`,
  ]
  const chunks: Buffer[] = [Buffer.from('%PDF-1.4\n', 'ascii')]
  const offsets = [0]
  let byteOffset = chunks[0].length
  for (const [index, object] of objects.entries()) {
    offsets.push(byteOffset)
    const chunk = Buffer.from(`${index + 1} 0 obj\n${object}\nendobj\n`, 'ascii')
    chunks.push(chunk)
    byteOffset += chunk.length
  }
  const xrefOffset = byteOffset
  const xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  chunks.push(Buffer.from(xref, 'ascii'))
  return Buffer.concat(chunks)
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getPublishedProject(slug)
  if (!project) return new Response('Project not found', { status: 404 })

  const lines = [
    'Sree Avani Properties',
    project.title,
    `Location: ${project.data.location}`,
    `Project type: ${project.data.projectType}`,
    `Status: ${project.data.projectStatus}`,
    'Project overview',
    ...wrapLines(project.data.description || ''),
    'Amenities and project benefits',
    ...project.data.highlights.flatMap((highlight) => wrapLines(`- ${highlight}`)),
    ...wrapLines('Please confirm all approvals, amenities, availability and site information directly with the company.'),
    ...wrapLines('Illustrative information only. This brochure is not a legal offer or a substitute for official project documents.'),
  ]
  const pdf = createBrochurePdf(lines)
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${project.slug}-brochure.pdf"`,
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
