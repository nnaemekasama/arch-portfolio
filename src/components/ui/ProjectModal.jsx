import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Maximize2,
  X,
} from "lucide-react"
import { Modal } from "./Modal"
import { cn } from "@/lib/utils"

export function ProjectModal({ project, open, onOpenChange }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!project) return null

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1,
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1,
    )
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <div className="p-0">
        {/* Image Gallery */}
        <div className="relative aspect-[16/9] bg-secondary overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={project.images[currentImageIndex]}
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Navigation Arrows */}
          {project.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-foreground/50 hover:text-foreground transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-foreground/50 hover:text-foreground transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {project.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-200",
                  currentImageIndex === index
                    ? "bg-accent w-6"
                    : "bg-foreground/30 hover:bg-foreground/50",
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          {/* Category Tags */}
          <div className="flex items-center gap-4 text-xs text-foreground/40 tracking-wide mb-4">
            {project.tags.map((tag, index) => (
              <span key={tag}>
                {tag}
                {index < project.tags.length - 1 && (
                  <span className="ml-4">·</span>
                )}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-2">
            {project.title}
          </h2>
          <p className="text-lg text-foreground/50 font-serif italic mb-6">
            {project.subtitle}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 py-6 border-y border-border">
            <div className="flex items-center gap-2 text-sm text-foreground/50">
              <MapPin className="w-4 h-4 text-accent" />
              {project.location}
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground/50">
              <Calendar className="w-4 h-4 text-accent" />
              {project.year}
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground/50">
              <Maximize2 className="w-4 h-4 text-accent" />
              {project.area}
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <p className="text-foreground/60 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Features */}
          <div className="mt-8">
            <h4 className="text-sm uppercase tracking-widest text-foreground/40 mb-4">
              Key Features
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-sm text-foreground/60"
                >
                  <span className="w-1 h-1 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ProjectModal
