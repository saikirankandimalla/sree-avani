'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'

const desktopQuery = '(min-width: 901px)'

function subscribeToDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia(desktopQuery)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getDesktopSnapshot() {
  return window.matchMedia(desktopQuery).matches
}

function getServerSnapshot() {
  return false
}

export function HeroMedia() {
  const isDesktop = useSyncExternalStore(subscribeToDesktop, getDesktopSnapshot, getServerSnapshot)

  if (isDesktop) {
    return <div className="hero-video" aria-hidden="true"><video autoPlay muted loop playsInline preload="metadata" tabIndex={-1}><source src="/hero-logo-animation.mp4" type="video/mp4" /></video></div>
  }

  return <div className="hero-photo" aria-hidden="true"><Image src="/hero-property.png" alt="" fill priority sizes="100vw" /></div>
}
