import { useEffect } from 'react'

// Animation is an enhancement only — content is visible by default in CSS.
// Marking items immediately keeps text readable without depending on scrolling.
export function useReveal(containerRef) {
  useEffect(() => {
    const root = containerRef?.current
    if (!root) return
    root.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
  }, [containerRef])
}
