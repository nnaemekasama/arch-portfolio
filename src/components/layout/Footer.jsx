import { motion } from "framer-motion"
import { Linkedin, Instagram, Send, ArrowUp } from "lucide-react"
import { scrollToElement } from "@/lib/utils"

const quickLinks = [
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
]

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

export function Footer() {
  return (
    <footer className="bg-primary border-t border-border">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToElement("hero")
                }}
                className="inline-block mb-6"
              >
                <span className="text-xl font-serif tracking-widest text-foreground">
                  PARVO ATELIER
                </span>
              </a>
              <p className="text-foreground/40 text-sm leading-relaxed max-w-sm mb-8">
                A visionary architectural studio creating spaces that inspire,
                transform, and endure. Based in San Francisco, working globally.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className="w-10 h-10 border border-border flex items-center justify-center text-foreground/40 hover:text-foreground hover:border-accent transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-6">
                Navigation
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToElement(link.id)}
                      className="text-foreground/40 hover:text-foreground transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm uppercase tracking-widest text-foreground/50 mb-6">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-foreground/40">
                <li>
                  123 Design District
                  <br />
                  San Francisco, CA 94102
                </li>
                <li>
                  <a
                    href="mailto:hello@parvoatelier.com"
                    className="hover:text-foreground transition-colors"
                  >
                    hello@parvoatelier.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+14155551234"
                    className="hover:text-foreground transition-colors"
                  >
                    +1 (415) 555-1234
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/30">
            &copy; {new Date().getFullYear()} Parvo Atelier. All rights
            reserved.
          </p>

          {/* Back to Top */}
          <button
            onClick={() => scrollToElement("hero")}
            className="flex items-center gap-2 text-xs text-foreground/30 hover:text-foreground transition-colors group"
          >
            <span className="uppercase tracking-widest">Back to Top</span>
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
