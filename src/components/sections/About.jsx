import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/ui"
import { scrollToElement } from "@/lib/utils"

export function About() {
  return (
    <section id="about" className="relative">
      {/* Main About Section - Cream Background */}
      <div className="bg-cream py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl ml-auto">
            <ScrollReveal>
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif italic text-foreground-dark leading-relaxed">
                A visionary architectural studio that connects design excellence
                with sustainable living. Parvo Atelier guides clients through
                transformative spaces, amplifies innovative design, and
                preserves architectural heritage for future generations.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <button
                onClick={() => scrollToElement("projects")}
                className="mt-12 text-sm uppercase tracking-widest text-foreground-dark/70 hover:text-foreground-dark transition-colors duration-300 group"
              >
                <span className="border-b border-foreground-dark/30 group-hover:border-foreground-dark pb-1">
                  ABOUT PARVO ATELIER
                </span>
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Gradient Image Section */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
            alt="Architectural interior"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(139, 115, 85, 0.4) 0%, rgba(139, 115, 85, 0.6) 100%)",
            }}
          />
        </motion.div>
      </div>

      {/* Philosophy Section - Dark Background */}
      <div className="bg-primary py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left Column */}
            <ScrollReveal>
              <span className="text-sm uppercase tracking-widest text-accent mb-6 block">
                Our Philosophy
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-8">
                Where Vision Meets Craftsmanship
              </h2>
              <div className="space-y-6 text-foreground/60 leading-relaxed">
                <p>
                  Founded in 2009, Parvo Atelier has grown from a small San
                  Francisco studio into an internationally recognized
                  architecture firm. Our approach combines cutting-edge
                  sustainable design with timeless aesthetic principles.
                </p>
                <p>
                  Every project begins with deep listening — understanding not
                  just what our clients want, but how they live, work, and
                  dream. This empathetic approach allows us to create spaces
                  that feel deeply personal while pushing the boundaries of
                  architectural innovation.
                </p>
              </div>
            </ScrollReveal>

            {/* Right Column - Stats */}
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-8 lg:pt-16">
                {[
                  { value: "15+", label: "Years of Excellence" },
                  { value: "120+", label: "Projects Completed" },
                  { value: "85+", label: "Global Clients" },
                  { value: "40+", label: "Design Awards" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center lg:text-left"
                  >
                    <p className="text-4xl md:text-5xl font-serif text-foreground mb-2">
                      {stat.value}
                    </p>
                    <p className="text-sm text-foreground/40 tracking-wide">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-secondary py-24 md:py-32">
        <div className="container mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground">
              Milestones
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            {[
              {
                year: "2009",
                title: "Studio Founded",
                description:
                  "Established in San Francisco with a vision for innovative architecture",
              },
              {
                year: "2014",
                title: "International Recognition",
                description:
                  "Received AIA Honor Award for Sustainable Design Excellence",
              },
              {
                year: "2018",
                title: "Global Expansion",
                description: "Opened satellite studios in London and Singapore",
              },
              {
                year: "2024",
                title: "Industry Leadership",
                description:
                  "Named among Top 10 Architecture Firms by Architectural Digest",
              },
            ].map((milestone, index) => (
              <ScrollReveal key={milestone.year} delay={index * 0.1}>
                <div className="flex gap-8 mb-12 last:mb-0">
                  <div className="flex-shrink-0 w-20">
                    <span className="text-2xl font-serif text-accent">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-1 pb-12 border-b border-border last:border-0">
                    <h3 className="text-xl font-serif text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-foreground/50">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
