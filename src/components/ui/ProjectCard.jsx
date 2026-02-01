import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function ProjectCard({ project, onClick, className, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl cursor-pointer",
        "bg-card border border-border",
        "transition-all duration-300 hover:border-accent/50",
        className,
      )}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

        {/* View Project Icon */}
        <div className="absolute top-4 right-4 p-2 rounded-full bg-accent/0 group-hover:bg-accent transition-all duration-300 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5 text-primary" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-xl font-serif font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-200">
          {project.title}
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-muted-foreground mb-2">{project.subtitle}</p>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">
            {project.location}
          </span>
          <span className="text-xs text-accent">{project.year}</span>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
