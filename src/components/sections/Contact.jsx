import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import {
  Send,
  CheckCircle,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Instagram,
} from "lucide-react"
import { ScrollReveal, Modal } from "@/components/ui"

// Form validation schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/parvoatelier",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/parvoatelier",
    label: "Instagram",
  },
  { icon: Send, href: "https://behance.net/parvoatelier", label: "Behance" },
]

export function Contact() {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Form submitted:", data)
    setIsSubmitting(false)
    setIsSuccessModalOpen(true)
    reset()
  }

  return (
    <section id="contact" className="bg-primary py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-foreground/50 max-w-xl mx-auto">
            We would love to hear about your project. Reach out and let's start
            a conversation.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 max-w-5xl mx-auto">
          {/* Contact Info */}
          <ScrollReveal>
            <div className="space-y-10">
              <div>
                <h3 className="text-xl font-serif text-foreground mb-8">
                  Contact Information
                </h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-foreground mb-1">Visit Us</p>
                      <p className="text-sm text-foreground/50">
                        123 Design District
                        <br />
                        San Francisco, CA 94102
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-foreground mb-1">Email Us</p>
                      <a
                        href="mailto:hello@parvoatelier.com"
                        className="text-sm text-foreground/50 hover:text-accent transition-colors"
                      >
                        hello@parvoatelier.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-foreground mb-1">Call Us</p>
                      <a
                        href="tel:+14155551234"
                        className="text-sm text-foreground/50 hover:text-accent transition-colors"
                      >
                        +1 (415) 555-1234
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-4">
                  Follow Us
                </h4>
                <div className="flex gap-4">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      className="w-10 h-10 border border-border flex items-center justify-center text-foreground/50 hover:text-foreground hover:border-accent transition-all duration-300"
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-foreground/50 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  {...register("name")}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-accent transition-colors"
                />
                {errors.name && (
                  <p className="text-sm text-red-400 mt-2">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-foreground/50 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  {...register("email")}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-accent transition-colors"
                />
                {errors.email && (
                  <p className="text-sm text-red-400 mt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-foreground/50 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  {...register("message")}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-accent transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-sm text-red-400 mt-2">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-widest text-foreground border-b border-accent pb-1 hover:text-accent transition-colors duration-300 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border border-foreground/30 border-t-foreground rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>

      {/* Success Modal */}
      <Modal open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <div className="p-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-16 h-16 mx-auto mb-6 rounded-full border border-accent/30 flex items-center justify-center"
          >
            <CheckCircle className="w-8 h-8 text-accent" />
          </motion.div>
          <h3 className="text-2xl font-serif text-foreground mb-3">
            Message Sent
          </h3>
          <p className="text-foreground/50 mb-8">
            Thank you for reaching out. We'll respond within 24-48 hours.
          </p>
          <button
            onClick={() => setIsSuccessModalOpen(false)}
            className="text-sm uppercase tracking-widest text-foreground border-b border-accent pb-1 hover:text-accent transition-colors"
          >
            Close
          </button>
        </div>
      </Modal>
    </section>
  )
}

export default Contact
