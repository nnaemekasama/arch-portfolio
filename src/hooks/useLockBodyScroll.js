import { useEffect } from "react"

/**
 * Reference counter for tracking how many components want scroll locked.
 * Using a module-level variable ensures all hook instances share the same counter.
 * This prevents race conditions when multiple components lock/unlock independently.
 */
let lockCount = 0

/**
 * Custom hook to lock body scroll when a component is mounted/active.
 * Uses a reference counter pattern to handle multiple simultaneous locks.
 *
 * Problem it solves:
 * - Modal sets overflow: hidden, then Navbar also sets overflow: hidden
 * - If Modal closes first, it sets overflow: unset, but Navbar still needs it locked!
 *
 * Solution:
 * - Each component increments a counter when locking
 * - Each component decrements when unlocking
 * - Body scroll is only restored when counter reaches 0
 *
 * @param {boolean} lock - Whether to lock the body scroll
 *
 * @example
 * // In a modal component:
 * useLockBodyScroll(isOpen)
 *
 * // In a mobile menu:
 * useLockBodyScroll(isMobileMenuOpen)
 */
export function useLockBodyScroll(lock) {
  useEffect(() => {
    if (!lock) return

    // Increment the lock counter
    lockCount++

    // Apply the lock (only matters on first lock, but harmless to set again)
    document.body.style.overflow = "hidden"

    // Cleanup: decrement counter and potentially restore scroll
    return () => {
      lockCount--

      // Only restore scroll when no components need it locked anymore
      if (lockCount === 0) {
        document.body.style.overflow = ""
      }
    }
  }, [lock])
}

export default useLockBodyScroll
