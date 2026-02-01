import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/ui"
import { services } from "@/data/services"
import { scrollToElement } from "@/lib/utils"

export function Services() {
  return (
    <section id="services" className="bg-cream py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground-dark mb-6">
            Our Services
          </h2>
          <p className="text-foreground-dark/60 max-w-xl mx-auto">
            Comprehensive architectural services tailored to transform your
            vision into exceptional spaces.
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <ScrollReveal key={service.id} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group p-8 border border-foreground-dark/10 hover:border-accent/30 transition-all duration-500"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-accent" strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-serif text-foreground-dark mb-4 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground-dark/60 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-sm text-foreground-dark/50"
                      >
                        <span className="w-1 h-1 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* CTA Section */}
        <ScrollReveal delay={0.4} className="mt-20 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-serif text-foreground-dark mb-6">
              Ready to Begin Your Project?
            </h3>
            <p className="text-foreground-dark/60 mb-8">
              Every exceptional space starts with a conversation. Let's discuss
              how we can bring your architectural vision to life.
            </p>
            <button
              onClick={() => scrollToElement("contact")}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-foreground-dark border-b border-accent pb-1 hover:text-accent transition-colors duration-300"
            >
              Start a Conversation
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Services
