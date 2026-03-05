"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Flame, Dumbbell, Heart } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Yoga",
    description:
      "Find balance and flexibility through mindful movement. Our expert-led yoga sessions blend traditional practice with modern techniques.",
    image: "/images/yoga.jpg",
    stat: "50+",
    statLabel: "Classes Weekly",
  },
  {
    icon: Flame,
    title: "HIIT",
    description:
      "High-intensity interval training designed to torch calories and build endurance. Push your limits with explosive, results-driven workouts.",
    image: "/images/hiit.jpg",
    stat: "800",
    statLabel: "Avg Cal Burned",
  },
  {
    icon: Dumbbell,
    title: "Strength",
    description:
      "Build raw power with progressive overload training. From free weights to machines, sculpt the physique you have always wanted.",
    image: "/images/strength.jpg",
    stat: "30+",
    statLabel: "Programs",
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateY: 8 }}
      animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        scale: 1.05,
        y: -8,
        boxShadow: "0 0 60px rgba(255,69,0,0.2)",
      }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card"
    >
      {/* Image with zoom on hover */}
      <div className="relative h-56 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-all duration-700 group-hover:brightness-110"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

        {/* Animated stat badge */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-primary/90 px-3 py-1.5 backdrop-blur-sm"
        >
          <span className="font-serif text-lg font-black text-primary-foreground">
            {service.stat}
          </span>
          <span className="text-xs font-semibold text-primary-foreground/80">
            {service.statLabel}
          </span>
        </motion.div>

        {/* Hover glow line on top */}
        <motion.div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
          whileHover={{ rotate: 10, scale: 1.1 }}
        >
          <service.icon className="h-6 w-6 text-primary" />
        </motion.div>
        <h3 className="mb-2 font-serif text-2xl font-bold uppercase tracking-tight text-card-foreground">
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>
      </div>
    </motion.div>
  )
}

export function Services() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="services" className="relative py-28 overflow-hidden" ref={sectionRef}>
      {/* Subtle parallax background accent */}
      <motion.div
        className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl"
        style={{ y: parallaxY }}
      />
      <motion.div
        className="absolute left-0 bottom-0 h-64 w-64 rounded-full bg-primary/3 blur-3xl"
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
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
          >
            OUR SERVICES
          </motion.h2>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 bg-primary"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
