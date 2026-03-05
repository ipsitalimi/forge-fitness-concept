"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useRef, useState } from "react"

const floatingBadges = [
  { label: "HIIT", top: "18%", left: "8%" },
  { label: "STRENGTH", top: "25%", right: "6%" },
  { label: "YOGA", bottom: "30%", left: "5%" },
  { label: "BOXING", bottom: "22%", right: "9%" },
]

const words = ["ELEVATE", "YOUR", "FITNESS"]

function RippleButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode
  href: string
  variant?: "primary" | "outline"
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples((prev) => [...prev, { x, y, id }])
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600)
  }

  const baseClass =
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-[0_0_30px_rgba(255,69,0,0.4)]"
      : "border-2 border-foreground/30 text-foreground hover:text-primary hover:border-primary"

  return (
    <motion.a
      href={href}
      onClick={handleClick}
      whileHover={{ scale: 1.1, y: -4, boxShadow: variant === "primary" ? "0 0 60px rgba(255,69,0,0.7)" : "0 0 30px rgba(255,69,0,0.2)" }}
      whileTap={{ scale: 0.94 }}
      className={`relative overflow-hidden rounded-lg px-10 py-4 font-serif text-sm font-bold uppercase tracking-wider transition-all ${baseClass}`}
    >
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute rounded-full bg-foreground/20"
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            top: ripple.y - 100,
            left: ripple.x - 100,
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </motion.a>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.4])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.55, 0.95])
  const badgeY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Layer 1: Deepest - Background image with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <div
          className="absolute inset-[-15%] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-fitness.jpg')" }}
        />
      </motion.div>

      {/* Layer 2: Foreground gradient overlays */}
      <motion.div
        className="absolute inset-0 bg-background"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Animated light sweep across the whole hero */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(255,69,0,0.08) 45%, rgba(255,69,0,0.15) 50%, rgba(255,69,0,0.08) 55%, transparent 60%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
        transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
      />

      {/* Floating UI badge elements - parallax layer */}
      <motion.div className="absolute inset-0 hidden lg:block" style={{ y: badgeY }}>
        {floatingBadges.map((badge, i) => (
          <motion.div
            key={badge.label}
            className="absolute rounded-full border border-primary/30 bg-background/30 px-4 py-1.5 font-serif text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-md"
            style={{
              top: badge.top,
              left: badge.left,
              right: badge.right,
              bottom: badge.bottom,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.8, scale: 1 }}
            transition={{ duration: 0.8, delay: 2 + i * 0.3 }}
          >
            <motion.span
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            >
              {badge.label}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>

      {/* Ambient floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/30"
            style={{
              width: 2 + (i % 3) * 2,
              height: 2 + (i % 3) * 2,
              left: `${8 + i * 9}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [0, -80 - i * 10, 0],
              x: [0, i % 2 === 0 ? 30 : -30, 0],
              opacity: [0, 0.9, 0],
              scale: [0.3, 1.8, 0.3],
            }}
            transition={{
              duration: 5 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Animated horizontal streaks */}
      <motion.div
        className="absolute left-0 top-[30%] h-px w-full bg-gradient-to-r from-transparent via-primary/25 to-transparent"
        animate={{ opacity: [0.05, 0.5, 0.05], scaleX: [0.6, 1, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-0 top-[65%] h-px w-full bg-gradient-to-r from-transparent via-primary/15 to-transparent"
        animate={{ opacity: [0.03, 0.35, 0.03], scaleX: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Content layer */}
      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        style={{ y: textY, scale: textScale, opacity: textOpacity }}
      >
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <motion.div
            className="h-px w-12 bg-primary"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-serif text-sm font-semibold uppercase text-primary"
          >
            Premium Fitness Studio
          </motion.p>
          <motion.div
            className="h-px w-12 bg-primary"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>

        {/* Word-by-word headline with blur-to-sharp + glow pulse */}
        <div className="mb-10">
          <h1 className="font-serif text-6xl font-black uppercase leading-none tracking-tight text-foreground md:text-8xl lg:text-9xl">
            {words.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden">
                <motion.span
                  className={`inline-block ${i === 2 ? "text-primary" : ""}`}
                  initial={{
                    y: "130%",
                    rotateX: 50,
                    filter: "blur(12px)",
                    opacity: 0,
                  }}
                  animate={{
                    y: "0%",
                    rotateX: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.6 + i * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
                {i < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </h1>
          {/* Subtle glow pulse behind headline */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, filter: "blur(12px)", y: 40 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.4, delay: 1.5 }}
          className="mx-auto mb-14 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          Join bold classes and expert trainers. Transform your body, strengthen
          your mind, and become part of a community that pushes limits.
        </motion.p>

        {/* CTAs with ripple effect */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8, type: "spring", stiffness: 80 }}
          className="flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <RippleButton href="#contact" variant="primary">
            Book a Class
          </RippleButton>
          <RippleButton href="#services" variant="outline">
            Learn More
          </RippleButton>
        </motion.div>
      </motion.div>

      {/* Side accent bars */}
      <motion.div
        className="absolute left-8 top-1/4 hidden h-40 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent lg:block"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.8, delay: 2.2 }}
      />
      <motion.div
        className="absolute right-8 bottom-1/4 hidden h-40 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent lg:block"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.8, delay: 2.4 }}
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <motion.div
            className="absolute inset-0 rounded-full border border-primary/40"
            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <a href="#services" aria-label="Scroll down">
            <ChevronDown className="h-8 w-8 text-muted-foreground" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
