import { Suspense, lazy } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar, Footer } from "@/components/layout"

// Lazy load sections for code splitting
const Hero = lazy(() => import("@/components/sections/Hero"))
const About = lazy(() => import("@/components/sections/About"))
const Projects = lazy(() => import("@/components/sections/Projects"))
const Services = lazy(() => import("@/components/sections/Services"))
const Testimonials = lazy(() => import("@/components/sections/Testimonials"))
const Contact = lazy(() => import("@/components/sections/Contact"))

// Loading fallback component
function SectionLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-primary">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="w-6 h-6 border border-accent/30 border-t-accent rounded-full"
      />
    </div>
  )
}

// Skip to content link for accessibility
function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:text-sm focus:tracking-widest"
    >
      Skip to main content
    </a>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-primary text-foreground">
      <SkipToContent />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      {/* 
        Single Suspense boundary for all lazy-loaded sections.
        
        Why this is better than separate boundaries:
        - With SEPARATE Suspense boundaries, each section loads sequentially (waterfall):
          Hero loads → About loads → Projects loads → etc.
        - With a SINGLE boundary, React fetches ALL chunks in PARALLEL:
          All sections load simultaneously, faster total load time.
        
        Separate boundaries are useful when you want progressive rendering
        (show sections as they become ready), but for a single-page portfolio
        where users see everything at once, parallel loading is optimal.
      */}
      <main id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<SectionLoader />}>
              <Hero />
              <About />
              <Projects />
              <Services />
              <Testimonials />
              <Contact />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
