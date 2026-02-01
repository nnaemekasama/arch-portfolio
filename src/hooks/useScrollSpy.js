import { useState, useEffect } from "react"

/**
 * Custom hook for tracking which section is currently in view
 * Uses IntersectionObserver for efficient scroll tracking
 * @param {string[]} sectionIds - Array of section IDs to observe
 * @param {Object} options - IntersectionObserver options
 * @param {Element|null} options.root - The element used as viewport (default: null = browser viewport)
 * @param {string} options.rootMargin - Margin around the root (default: "-20% 0px -60% 0px")
 * @param {number|number[]} options.threshold - Visibility threshold to trigger (default: 0)
 * @returns {string} - ID of the currently active section
 */
export function useScrollSpy(sectionIds, options = {}) {
  // Destructure options into primitive/stable values to avoid reference comparison issues
  // When an object is passed as a dependency, React compares by reference not value.
  // A new object {} !== {} even with same contents, causing infinite re-renders.
  // By extracting primitives, we ensure stable dependency comparisons.
  const {
    root = null,
    rootMargin = "-20% 0px -60% 0px",
    threshold = 0,
  } = options

  const [activeSection, setActiveSection] = useState(sectionIds[0] || "")

  useEffect(() => {
    const observerOptions = {
      root,
      rootMargin,
      threshold,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    // Cleanup: disconnect() stops observing all targets at once
    // More efficient than iterating and calling unobserve() on each element
    return () => {
      observer.disconnect()
    }
  }, [sectionIds, root, rootMargin, threshold]) // Primitives only - stable comparisons

  return activeSection
}

export default useScrollSpy
