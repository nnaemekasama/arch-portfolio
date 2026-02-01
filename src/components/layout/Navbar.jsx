import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useScrollSpy, useIsMobile, useLockBodyScroll } from "@/hooks"
import { scrollToElement, cn } from "@/lib/utils"

const leftNavLinks = [
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
]

const rightNavLinks = [
  { id: "testimonials", label: "Journal" },
  { id: "contact", label: "Contact" },
]

const allNavLinks = [
  { id: "hero", label: "Home" },
  ...leftNavLinks,
  ...rightNavLinks,
]

export function Navbar() {
  const [isPastHero, setIsPastHero] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const activeSection = useScrollSpy(allNavLinks.map((link) => link.id))
  const isMobile = useIsMobile()

  const handleScroll = useCallback(() => {
    // Don't hide navbar when mobile menu is open
    if (isMobileMenuOpen) {
      setIsVisible(true)
      return
    }

    const currentScrollY = window.scrollY
    const heroHeight = window.innerHeight
    const scrollDelta = currentScrollY - lastScrollY.current

    // Determine if we're past the hero section
    const pastHero = currentScrollY > heroHeight * 0.9
    setIsPastHero(pastHero)

    // Determine visibility based on scroll direction
    if (currentScrollY <= heroHeight * 0.9) {
      // In hero section - always show
      setIsVisible(true)
    } else if (scrollDelta < -5) {
      // Scrolling up (with threshold to avoid jitter) - show instantly
      setIsVisible(true)
    } else if (scrollDelta > 5) {
      // Scrolling down past hero - hide smoothly
      setIsVisible(false)
    }

    lastScrollY.current = currentScrollY
  }, [isMobileMenuOpen])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  useEffect(() => {
    if (!isMobile && isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
  }, [isMobile, isMobileMenuOpen])

  // Use centralized scroll lock hook - coordinates with Modal and other components
  // to prevent conflicts when multiple components try to control body scroll
  useLockBodyScroll(isMobileMenuOpen)

  const handleNavClick = (id) => {
    scrollToElement(id)
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "transition-all duration-300 ease-in-out",
        // Background: transparent over hero, solid over content
        isPastHero
          ? "bg-primary/95 backdrop-blur-sm border-b border-border/50"
          : "bg-transparent border-b border-transparent",
        // Visibility: translate up to hide, down to show
        isVisible ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left Navigation */}
        <div className="hidden lg:flex items-center gap-10 flex-1">
          {leftNavLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={cn(
                "text-sm tracking-wide transition-all duration-300",
                activeSection === link.id
                  ? "text-foreground"
                  : "text-foreground/50 hover:text-foreground",
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Center Logo */}
        <motion.a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick("hero")
          }}
          className="flex items-center justify-center"
          whileHover={{ opacity: 0.8 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-xl md:text-2xl font-serif tracking-widest text-foreground">
            PARVO ATELIER
          </span>
        </motion.a>

        {/* Right Navigation */}
        <div className="hidden lg:flex items-center justify-end gap-10 flex-1">
          {rightNavLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={cn(
                "text-sm tracking-wide transition-all duration-300",
                activeSection === link.id
                  ? "text-foreground"
                  : "text-foreground/50 hover:text-foreground",
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-foreground/70 hover:text-foreground transition-colors"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-primary/95 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-x-0 top-20 bg-primary border-t border-border/30 lg:hidden"
            >
              <div className="container mx-auto px-6 py-8">
                <nav className="flex flex-col items-center gap-6">
                  {allNavLinks.map((link, index) => (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNavClick(link.id)}
                      className={cn(
                        "text-lg tracking-wide transition-colors duration-300",
                        activeSection === link.id
                          ? "text-foreground"
                          : "text-foreground/50 hover:text-foreground",
                      )}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
