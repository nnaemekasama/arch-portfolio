import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function ServiceCard({ service, index = 0, className }) {
  const Icon = service.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={cn(
        "group relative p-8 rounded-2xl",
        "bg-card/50 backdrop-blur-sm border border-border",
        "hover:border-accent/50 hover:bg-card/80",
        "transition-all duration-300",
        className,
      )}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
        <Icon className="h-7 w-7 text-accent" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-serif font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-200">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2">
        {service.features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className="w-1 h-1 rounded-full bg-accent" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.article>
  )
}

export default ServiceCard
