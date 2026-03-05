"use client"

import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const images = [
  { src: "/images/gallery-1.jpg", alt: "Group fitness class" },
  { src: "/images/gallery-2.jpg", alt: "Barbell training" },
  { src: "/images/gallery-3.jpg", alt: "Kettlebell workout" },
  { src: "/images/gallery-4.jpg", alt: "Battle ropes" },
  { src: "/images/gallery-5.jpg", alt: "Yoga session" },
  { src: "/images/gallery-6.jpg", alt: "Pull-ups" },
  { src: "/images/gallery-7.jpg", alt: "Boxing training" },
  { src: "/images/gallery-8.jpg", alt: "Recovery stretching" },
  { src: "/images/gallery-9.jpg", alt: "Spinning class" },
  { src: "/images/gallery-10.jpg", alt: "TRX training" },
  { src: "/images/gallery-11.jpg", alt: "Deadlift" },
  { src: "/images/gallery-12.jpg", alt: "Team celebration" },
]

const heights = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-square",
]

export function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const [lightbox, setLightbox] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section className="relative py-28 overflow-hidden" ref={ref}>
      {/* Parallax accent */}
      <motion.div
        className="absolute right-0 top-20 h-80 w-80 rounded-full bg-primary/4 blur-3xl"
        style={{ y: parallaxY }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 1 }}
            className="mb-3 font-serif text-sm font-semibold uppercase text-primary"
          >
            Our Studio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
          >
            GALLERY
          </motion.h2>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 bg-primary"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Masonry grid with staggered reveals */}
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {images.map((image, i) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group mb-4 cursor-pointer overflow-hidden rounded-lg break-inside-avoid"
              onClick={() => setLightbox(i)}
            >
              <div className={`relative ${heights[i]} overflow-hidden`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover grayscale transition-all duration-700 group-hover:scale-115 group-hover:grayscale-0"
                />
                {/* Colored overlay on hover */}
                <div className="absolute inset-0 bg-primary/0 transition-all duration-500 group-hover:bg-primary/15" />
                {/* Bottom glow line */}
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {/* Title overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-background/80 to-transparent p-3 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    {image.alt}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox with dramatic zoom */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <motion.button
              onClick={() => setLightbox(null)}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              whileHover={{ scale: 1.1, rotate: 90 }}
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-card"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </motion.button>
            <motion.div
              initial={{ scale: 0.7, opacity: 0, rotateY: 10 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.7, opacity: 0, rotateY: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[80vh] max-w-4xl overflow-hidden rounded-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                width={1200}
                height={800}
                className="h-auto max-h-[80vh] w-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
