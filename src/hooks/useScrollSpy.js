import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently filling most of the viewport.
 * Used to highlight the active nav link.
 */
export function useScrollSpy(sectionIds, offset = 0.35) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setActiveId(visible[0].target.id)
      },
      {
        rootMargin: `-${Math.round(offset * 100)}% 0px -${Math.round((1 - offset - 0.2) * 100)}% 0px`,
        threshold: [0, 0.15, 0.4, 0.75, 1],
      },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sectionIds, offset])

  return activeId
}
