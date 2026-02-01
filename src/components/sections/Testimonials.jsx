import { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { ScrollReveal } from "@/components/ui"
import { testimonials } from "@/data/testimonials"

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section id="testimonials" className="bg-secondary py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Client Reflections
          </h2>
          <p className="text-foreground/50 max-w-xl mx-auto">
            Stories from those who have entrusted us with their architectural
            dreams.
          </p>
        </ScrollReveal>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation */}
          <div className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={scrollPrev}
              className="p-3 text-foreground/30 hover:text-foreground transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="hidden md:flex absolute -right-16 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={scrollNext}
              className="p-3 text-foreground/30 hover:text-foreground transition-colors duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Carousel Container */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="flex-shrink-0 w-full px-4">
                  <div className="text-center">
                    {/* Quote Icon */}
                    <Quote className="w-10 h-10 text-accent/30 mx-auto mb-8" />

                    {/* Quote */}
                    <blockquote className="text-xl md:text-2xl lg:text-3xl font-serif text-foreground leading-relaxed mb-10 italic">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex flex-col items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-accent/20"
                      />
                      <p className="font-serif text-lg text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-foreground/50 mt-1">
                        {testimonial.role}, {testimonial.company}
                      </p>
                      {testimonial.project && (
                        <p className="text-xs text-accent mt-2 tracking-wide">
                          Project: {testimonial.project}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-10 md:hidden">
            <button
              onClick={scrollPrev}
              className="p-2 text-foreground/30 hover:text-foreground transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className="p-2 text-foreground/30 hover:text-foreground transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <ScrollReveal delay={0.3} className="mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-border pt-16">
            {[
              { value: "98%", label: "Client Satisfaction" },
              { value: "4.9", label: "Average Rating" },
              { value: "85%", label: "Repeat Clients" },
              { value: "100%", label: "On-Time Delivery" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <p className="text-3xl md:text-4xl font-serif text-accent mb-2">
                  {stat.value}
                </p>
                <p className="text-xs text-foreground/40 tracking-wide uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Testimonials
