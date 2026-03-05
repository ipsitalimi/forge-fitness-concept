"use client"

import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    image: "/images/testimonial-1.jpg",
    quote:
      "Forge Fitness completely transformed my life. The trainers are incredibly supportive and the community keeps me coming back every single day.",
    rating: 5,
    role: "Member for 2 years",
  },
  {
    name: "David Chen",
    image: "/images/testimonial-2.jpg",
    quote:
      "I have tried many gyms before, but nothing compares to the energy and expertise at Forge. The HIIT classes are absolutely incredible and the results speak for themselves.",
    rating: 5,
    role: "Member for 1 year",
  },
  {
    name: "James Rodriguez",
    image: "/images/testimonial-3.jpg",
    quote:
      "The strength training program here is world-class. My coach created a personalized plan that helped me achieve goals I never thought were possible.",
    rating: 5,
    role: "Member for 3 years",
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [current, setCurrent] = useState(0)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative py-28 overflow-hidden" ref={ref}>
      {/* Parallax background image */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div
          className="absolute inset-[-20%] bg-cover bg-center"
          style={{ backgroundImage: "url('/images/gallery-4.jpg')" }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-background/92 backdrop-blur-sm" />

      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 1 }}
            className="mb-3 font-serif text-sm font-semibold uppercase text-primary"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
          >
            WHAT MEMBERS SAY
          </motion.h2>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 bg-primary"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Slider */}
        <div className="relative">
          {/* Decorative quote icon */}
          <motion.div
            className="absolute -top-2 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Quote className="h-20 w-20 text-primary" />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 80, scale: 0.95, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -80, scale: 0.95, filter: "blur(6px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              {/* Avatar with ring animation */}
              <motion.div
                className="relative mx-auto mb-6 h-24 w-24"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              >
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                <motion.div
                  className="absolute inset-[-4px] rounded-full border border-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <div className="h-full w-full overflow-hidden rounded-full border-2 border-primary">
                  <Image
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>

              <div className="mb-4 flex items-center justify-center gap-1">
                {Array.from({ length: testimonials[current].rating }).map(
                  (_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.08, type: "spring" }}
                    >
                      <Star className="h-5 w-5 fill-primary text-primary" />
                    </motion.div>
                  )
                )}
              </div>

              <blockquote className="mb-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
                {`"${testimonials[current].quote}"`}
              </blockquote>

              <p className="font-serif text-lg font-bold text-foreground">
                {testimonials[current].name}
              </p>
              <p className="text-sm text-muted-foreground">
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <motion.button
              onClick={() =>
                setCurrent(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              whileHover={{ scale: 1.15, borderColor: "var(--primary)" }}
              whileTap={{ scale: 0.9 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setCurrent(i)}
                  animate={{
                    width: i === current ? 32 : 8,
                    backgroundColor: i === current ? "var(--primary)" : "rgba(156,163,175,0.3)",
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-2 rounded-full"
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={() =>
                setCurrent((prev) => (prev + 1) % testimonials.length)
              }
              whileHover={{ scale: 1.15, borderColor: "var(--primary)" }}
              whileTap={{ scale: 0.9 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
