import { forwardRef } from "react"
import { cn } from "@/lib/utils"

const Input = forwardRef(({ className, type, error, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-lg border bg-muted/50 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200",
        "border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})

Input.displayName = "Input"

const Textarea = forwardRef(({ className, error, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-lg border bg-muted/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 resize-none",
        "border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})

Textarea.displayName = "Textarea"

const Label = forwardRef(({ className, error, ...props }, ref) => {
  return (
    <label
      className={cn(
        "text-sm font-medium text-foreground/80",
        error && "text-red-500",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})

Label.displayName = "Label"

export { Input, Textarea, Label }
