import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SiteFooter } from '@/core/components/layouts/SiteFooter'
import { Anchor } from '@/core/components/atoms/Link'
import { SiteHeader } from '@/core/components/layouts/SiteHeader'
import { RouteTransition } from '@/core/components/layouts/RouteTransition'

export function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0 })
      return
    }

    let frame = 0
    let attempts = 0
    const scrollToTarget = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
      if (attempts < 36) {
        attempts += 1
        frame = window.requestAnimationFrame(scrollToTarget)
      }
    }

    frame = window.requestAnimationFrame(scrollToTarget)
    return () => window.cancelAnimationFrame(frame)
  }, [location.key, location.pathname, location.hash])

  return (
    <>
      <Anchor className="skip-link" href="#main-content">Bỏ qua điều hướng</Anchor>
      <div id="top" />
      <SiteHeader />
      <main id="main-content">
        <RouteTransition />
      </main>
      <SiteFooter />
    </>
  )
}
