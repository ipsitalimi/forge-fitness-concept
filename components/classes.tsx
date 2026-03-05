"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Clock } from "lucide-react"

const schedule = [
  { time: "6:00 AM", monday: "Yoga Flow", tuesday: "HIIT Burn", wednesday: "Strength", thursday: "Yoga Flow", friday: "HIIT Burn", saturday: "Open Gym" },
  { time: "8:00 AM", monday: "Strength", tuesday: "Boxing", wednesday: "Yoga Flow", thursday: "HIIT Burn", friday: "Strength", saturday: "Yoga Flow" },
  { time: "10:00 AM", monday: "HIIT Burn", tuesday: "Yoga Flow", wednesday: "Boxing", thursday: "Strength", friday: "Yoga Flow", saturday: "HIIT Burn" },
  { time: "12:00 PM", monday: "Boxing", tuesday: "Strength", wednesday: "HIIT Burn", thursday: "Yoga Flow", friday: "Boxing", saturday: "Strength" },
  { time: "5:00 PM", monday: "Strength", tuesday: "HIIT Burn", wednesday: "Strength", thursday: "Boxing", friday: "HIIT Burn", saturday: "---" },
  { time: "7:00 PM", monday: "Yoga Flow", tuesday: "Strength", wednesday: "Yoga Flow", thursday: "HIIT Burn", friday: "Strength", saturday: "---" },
]

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"] as const

function getClassColor(className: string) {
  if (className.includes("Yoga")) return "text-accent"
  if (className.includes("HIIT")) return "text-primary"
  if (className.includes("Strength")) return "text-foreground"
  if (className.includes("Boxing")) return "text-destructive"
  return "text-muted-foreground"
}

export function Classes() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section id="classes" className="relative py-28 overflow-hidden" ref={ref}>
      {/* Parallax background accent */}
      <motion.div
        className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/4 blur-3xl"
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
            Weekly Schedule
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl"
          >
            CLASS SCHEDULE
          </motion.h2>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 bg-primary"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Schedule table with row-by-row reveal */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-x-auto rounded-xl border border-border bg-card"
        >
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-4 text-left">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </th>
                {days.map((day) => (
                  <th
                    key={day}
                    className="px-4 py-4 font-serif text-xs font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, i) => (
                <motion.tr
                  key={row.time}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`border-b border-border/50 transition-colors hover:bg-primary/5 ${
                    i % 2 === 0 ? "bg-card" : "bg-secondary/20"
                  }`}
                >
                  <td className="px-4 py-3 font-serif text-sm font-bold text-foreground">
                    {row.time}
                  </td>
                  {days.map((day) => (
                    <td
                      key={day}
                      className={`px-4 py-3 text-sm font-semibold transition-colors ${getClassColor(
                        row[day]
                      )}`}
                    >
                      {row[day]}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.08, boxShadow: "0 0 40px rgba(255,69,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="inline-block rounded-lg bg-primary px-8 py-3.5 font-serif text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[0_0_15px_rgba(255,69,0,0.2)] transition-all"
          >
            Schedule Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
