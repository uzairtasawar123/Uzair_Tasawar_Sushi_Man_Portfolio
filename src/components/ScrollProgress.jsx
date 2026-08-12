import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin salmon bar pinned to the top edge, tracking page scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-[var(--color-salmon-500)] via-[var(--color-salmon-400)] to-[var(--color-gold-400)]"
      aria-hidden="true"
    />
  )
}
