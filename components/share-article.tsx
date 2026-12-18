'use client'

import { useState } from 'react'
import { Share2 } from 'lucide-react'

export function ShareArticle() {
  const [label, setLabel] = useState('Share article')
  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: document.title, url })
      else { await navigator.clipboard.writeText(url); setLabel('Link copied') }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') setLabel('Could not share')
    }
  }
  return <button type="button" className="share-article" onClick={share}><Share2 size={16} />{label}</button>
}
