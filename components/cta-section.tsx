"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Loader2, CheckCircle } from "lucide-react"

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
    setTimeout(() => setIsSuccess(false), 3000)
  }

  return (
    <section id="contact" className="relative py-28 overflow-hidden" ref={ref}>
      {/* Animated background */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#cc3700]" />
      </motion.div>

      {/* Animated diagonal lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-primary-foreground/10"
            style={{
              width: "200%",
              top: `${20 + i * 15}%`,
              left: "-50%",
              transform: "rotate(-12deg)",
            }}
            animate={{ x: ["-20%", "20%"] }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-4 font-serif text-4xl font-black uppercase tracking-tight text-primary-foreground md:text-5xl"
          >
            READY TO START YOUR FITNESS JOURNEY?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-10 text-lg text-primary-foreground/80"
          >
            Sign up today and get your first class free. No commitments, no
            contracts.
          </motion.p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit}
          className="mx-auto max-w-lg"
        >
          <div className="flex flex-col gap-4">
            {["Your Name", "Your Email", "Your Phone"].map((placeholder, i) => (
              <motion.input
                key={placeholder}
                type={placeholder.includes("Email") ? "email" : placeholder.includes("Phone") ? "tel" : "text"}
                placeholder={placeholder}
                required={!placeholder.includes("Phone")}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                whileFocus={{ scale: 1.02, borderColor: "rgba(255,255,255,0.6)" }}
                className="rounded-lg border-2 border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3.5 text-primary-foreground placeholder:text-primary-foreground/50 transition-all focus:border-primary-foreground focus:outline-none"
              />
            ))}
            <motion.button
              type="submit"
              disabled={isSubmitting || isSuccess}
              whileHover={{ scale: 1.06, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="flex items-center justify-center gap-2 rounded-lg bg-background px-8 py-4 font-serif text-sm font-bold uppercase tracking-wider text-foreground transition-all disabled:opacity-80"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {"Submitting..."}
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  {"Submitted!"}
                </>
              ) : (
                "Start Your Journey"
              )}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
