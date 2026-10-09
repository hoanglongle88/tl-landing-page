import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { useLocation, useOutlet } from 'react-router'

const routeVariants = {
  enter: { opacity: 0, x: 20, z: -18, rotateY: -3 },
  center: { opacity: 1, x: 0, z: 0, rotateY: 0 },
  exit: { opacity: 0, x: -16, z: -18, rotateY: 3 },
  reducedEnter: { opacity: 0 },
  reducedCenter: { opacity: 1 },
  reducedExit: { opacity: 0 },
}

function AnimatedRoute({ outlet, reduced }: { outlet: ReactNode; reduced: boolean }) {
  const isPresent = useIsPresent()
  return (
    <motion.div
      className="route-transition-page"
      variants={routeVariants}
      initial={reduced ? 'reducedEnter' : 'enter'}
      animate={reduced ? 'reducedCenter' : 'center'}
      exit={reduced ? 'reducedExit' : 'exit'}
      transition={reduced
        ? { duration: 0.12, ease: 'easeOut' }
        : { duration: 0.42, ease: [0.22, 0.72, 0.18, 1] }}
      style={{ pointerEvents: isPresent ? 'auto' : 'none', transformStyle: 'preserve-3d' }}
    >
      {outlet}
    </motion.div>
  )
}

export function RouteTransition() {
  const location = useLocation()
  const outlet = useOutlet()
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="route-transition-scene">
      <AnimatePresence mode="wait" initial={false}>
        <AnimatedRoute key={location.pathname} outlet={outlet} reduced={prefersReducedMotion ?? false} />
      </AnimatePresence>
    </div>
  )
}
