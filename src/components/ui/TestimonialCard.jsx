import { Quote } from "lucide-react"
import { cn } from "@/lib/utils"

export function TestimonialCard({ testimonial, className }) {
  return (
    <article
      className={cn(
        "relative p-8 rounded-2xl",
        "bg-card/50 backdrop-blur-sm border border-border",
        "min-w-[320px] max-w-lg flex-shrink-0",
        className,
      )}
    >
      {/* Quote Icon */}
      <Quote className="h-10 w-10 text-accent/30 mb-4" />

      {/* Quote */}
      <blockquote className="text-foreground text-lg leading-relaxed mb-6">
        "{testimonial.quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          loading="lazy"
          className="w-14 h-14 rounded-full object-cover border-2 border-accent/20"
        />
        <div>
          <p className="font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>

      {/* Project Link */}
      {testimonial.project && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Project: <span className="text-accent">{testimonial.project}</span>
          </p>
        </div>
      )}
    </article>
  )
}

export default TestimonialCard
