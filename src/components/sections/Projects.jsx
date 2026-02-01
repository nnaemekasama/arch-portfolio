import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { ScrollReveal, ProjectModal } from "@/components/ui"
import { projects, projectCategories } from "@/data/projects"
import { cn } from "@/lib/utils"

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [hoveredProject, setHoveredProject] = useState(null)

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedCategory))

  const handleProjectClick = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  return (
    <section id="projects" className="bg-primary py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Selected Works
          </h2>
          <p className="text-foreground/50 max-w-xl mx-auto">
            A curated collection of our most distinguished architectural
            projects, spanning residential, commercial, and sustainable design.
          </p>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal
          delay={0.2}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "text-sm tracking-wide transition-all duration-300 pb-1",
                selectedCategory === category
                  ? "text-foreground border-b border-accent"
                  : "text-foreground/40 hover:text-foreground/70",
              )}
            >
              {category}
            </button>
          ))}
        </ScrollReveal>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => handleProjectClick(project)}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <motion.img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredProject === project.id ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  />

                  {/* Hover Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-primary/60 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{
                        scale: hoveredProject === project.id ? 1 : 0.8,
                        opacity: hoveredProject === project.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-14 h-14 rounded-full border border-foreground/30 flex items-center justify-center"
                    >
                      <ArrowUpRight className="w-5 h-5 text-foreground" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-xs text-foreground/40 tracking-wide">
                    <span>{project.category}</span>
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif text-foreground group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground/50">
                    {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-foreground/50">
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </section>
  )
}

export default Projects
