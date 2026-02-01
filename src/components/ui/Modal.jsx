import * as Dialog from "@radix-ui/react-dialog"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLockBodyScroll } from "@/hooks"

export function Modal({ open, onOpenChange, children, className }) {
  // Use centralized scroll lock hook instead of directly manipulating body overflow.
  // This prevents conflicts when multiple components (Modal + Navbar) both try to
  // control scroll independently - the hook uses a reference counter to ensure
  // scroll is only restored when ALL components have released their locks.
  useLockBodyScroll(open)

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  className={cn(
                    "w-full max-w-4xl max-h-[90vh] overflow-y-auto",
                    "bg-card border border-border",
                    "focus:outline-none",
                    className,
                  )}
                >
                  <Dialog.Close asChild>
                    <button
                      className="absolute right-4 top-4 z-10 p-2 text-foreground/50 hover:text-foreground transition-colors"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </Dialog.Close>
                  {children}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

export function ModalTitle({ children, className }) {
  return (
    <Dialog.Title
      className={cn("text-2xl font-serif text-foreground", className)}
    >
      {children}
    </Dialog.Title>
  )
}

export function ModalDescription({ children, className }) {
  return (
    <Dialog.Description className={cn("text-foreground/50 mt-2", className)}>
      {children}
    </Dialog.Description>
  )
}

export default Modal
