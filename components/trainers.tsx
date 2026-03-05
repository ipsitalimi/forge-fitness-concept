"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"

const trainers = [
  {
    name: "Marcus Rivera",
    role: "Head Strength Coach",
    image: "/images/trainer-1.jpg",
  },
  {
    name: "Aria Chen",
    role: "Yoga Instructor",
    image: "/images/trainer-2.jpg",
  },
  {
    name: "Jamal Thompson",
    role: "Boxing Coach",
    image: "/images/trainer-3.jpg",
  },
  {
    name: "Lena Park",
    role: "HIIT Specialist",
    image: "/images/trainer-4.jpg",
  },
]

const stats = [
  { value: 1000, suffix: "+", label: "Members" },
  { value: 25, suffix: "+", label: "Trainers" },
  { value: 10, suffix: "+", label: "Years" },
  { value: 50, suffix: "+", label: "Classes" },
]

function AnimatedCounter({
  target,
  suffix,
  isInView,
}: {
  target: number
  suffix: string
  isInView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function Trainers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const parallaxLeft = useTransform(scrollYProgress, [0, 1], [60, -60])
  const parallaxRight = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <section id="trainers" className="relative py-28 overflow-hidden" ref={ref}>
      {/* Parallax accents */}
      <motion.div
        className="absolute left-0 top-20 h-80 w-80 rounded-full bg-primary/5 blur-3xl"
        style={{ y: parallaxLeft }}
      />
      <motion.div
        className="absolute right-0 bottom-20 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
        style={{ y: parallaxRight }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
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
            Meet the Team
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
          >
            EXPERT TRAINERS
          </motion.h2>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 bg-primary"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Split layout */}
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          {/* Philosophy text with slide-in */}
          <motion.div
            initial={{ opacity: 0, x: -60, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="mb-4 font-serif text-3xl font-bold uppercase tracking-tight text-foreground">
              Our Philosophy
            </h3>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              At Forge Fitness, we believe in the power of community, the
              strength of individual determination, and the wellness that comes
              from pushing your body and mind beyond perceived limits.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our trainers are not just certified professionals; they are
              passionate mentors dedicated to helping you achieve your personal
              best. Every program is tailored, every session is purposeful, and
              every member is family.
            </p>
            <motion.div
              className="mt-6 h-1 w-20 bg-primary"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              style={{ transformOrigin: "left" }}
            />
          </motion.div>

          {/* Trainer grid with staggered 3D reveals */}
          <div className="grid grid-cols-2 gap-4">
            {trainers.map((trainer, i) => (
              <motion.div
                key={trainer.name}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  rotateY: i % 2 === 0 ? -15 : 15,
                  y: 40,
                }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1, rotateY: 0, y: 0 }
                    : {}
                }
                transition={{
                  duration: 0.8,
                  delay: 0.4 + i * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.06,
                  y: -6,
                  boxShadow: "0 20px 50px rgba(255,69,0,0.2)",
                }}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="relative aspect-square">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  {/* Glow border on hover */}
                  <div className="absolute inset-0 rounded-xl border-2 border-primary/0 transition-all duration-500 group-hover:border-primary/40" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                    <p className="font-serif text-sm font-bold uppercase tracking-wider text-foreground">
                      {trainer.name}
                    </p>
                    <p className="text-xs text-primary">{trainer.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats row with dramatic reveal */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={statsInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-4 items-center gap-4 md:gap-8 md:p-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={statsInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="text-center"
            >
              <p className="font-serif text-3xl font-black text-primary sm:text-4xl md:text-5xl">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  isInView={statsInView}
                />
              </p>
              <p className="mt-2 font-serif text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
