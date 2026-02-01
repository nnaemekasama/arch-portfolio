import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronUp, ChevronDown } from "lucide-react"
import { projects } from "@/data/projects"

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % projects.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const goToPrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goToNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  // Get visible projects (prev, current, next)
  const getVisibleProjects = () => {
    const prev = (currentIndex - 1 + projects.length) % projects.length
    const next = (currentIndex + 1) % projects.length
    return [
      { ...projects[prev], position: "left" },
      { ...projects[currentIndex], position: "center" },
      { ...projects[next], position: "right" },
    ]
  }

  const visibleProjects = getVisibleProjects()
  const currentProject = projects[currentIndex]

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-primary flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Navigation Arrow - Top */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={goToPrev}
        className="absolute top-28 left-1/2 -translate-x-1/2 z-30 text-foreground/40 hover:text-foreground transition-colors duration-300"
        aria-label="Previous project"
      >
        <span className="text-sm tracking-widest">Prev</span>
      </motion.button>

      {/* Oval Frames Container */}
      <div className="relative w-full max-w-6xl mx-auto px-6 flex items-center justify-center gap-4 md:gap-8 lg:gap-12 mt-16">
        {visibleProjects.map((project, index) => {
          const isCenter = project.position === "center"
          const isLeft = project.position === "left"
          const isRight = project.position === "right"

          return (
            <motion.div
              key={`${project.id}-${project.position}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: isCenter ? 1 : 0.6,
                scale: isCenter ? 1 : 0.75,
                y: isCenter ? 0 : 20,
              }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className={`relative cursor-pointer transition-all duration-500 ${
                isCenter ? "z-20" : "z-10"
              }`}
              onClick={() => {
                if (isLeft) goToPrev()
                if (isRight) goToNext()
              }}
            >
              {/* Oval Frame */}
              <div
                className={`relative rounded-full overflow-hidden ${
                  isCenter
                    ? "w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 lg:w-72 lg:h-96"
                    : "w-32 h-44 sm:w-40 sm:h-52 md:w-48 md:h-64 lg:w-56 lg:h-72 hidden sm:block"
                }`}
                style={{
                  boxShadow: isCenter
                    ? "0 30px 80px -20px rgba(0, 0, 0, 0.7)"
                    : "0 20px 60px -20px rgba(0, 0, 0, 0.5)",
                }}
              >
                {/* Bronze Border */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none z-10"
                  style={{
                    border: `3px solid ${isCenter ? "#8B7355" : "#8B735580"}`,
                  }}
                />

                {/* Image */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={project.thumbnail}
                    src={project.thumbnail}
                    alt={project.title}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Subtle overlay for side images */}
                {!isCenter && (
                  <div className="absolute inset-0 bg-primary/30 rounded-full" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Project Info */}
      <div className="relative z-20 text-center mt-12 md:mt-16 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Project Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif tracking-wide text-foreground mb-4 uppercase">
              {currentProject.title.toUpperCase()}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-foreground/60 font-serif italic mb-8">
              {currentProject.subtitle}
            </p>

            {/* Project Meta */}
            <div className="flex items-center justify-center gap-6 md:gap-10 text-sm text-foreground/50">
              <span className="tracking-wide">{currentProject.category}</span>
              <span className="w-1 h-1 rounded-full bg-accent" />
              <span className="tracking-wide">{currentProject.year}</span>
              <span className="w-1 h-1 rounded-full bg-accent" />
              <span className="tracking-wide">{currentProject.location}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrow - Bottom */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={goToNext}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-foreground/40 hover:text-foreground transition-colors duration-300"
        aria-label="Next project"
      >
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>

      {/* Project Counter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 right-8 text-sm text-foreground/30 tracking-widest hidden md:block"
      >
        <span className="text-foreground">
          {String(currentIndex + 1).padStart(2, "0")}
        </span>
        <span className="mx-2">/</span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </motion.div>
    </section>
  )
}

export default Hero
