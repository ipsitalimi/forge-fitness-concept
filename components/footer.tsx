"use client"

import { Instagram, Facebook, Twitter, Mail } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="font-serif text-lg font-black tracking-tighter text-primary-foreground">
                  F
                </span>
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-card-foreground">
                FORGE FITNESS
              </span>
            </div>
            <p className="mb-6 max-w-sm leading-relaxed text-muted-foreground">
              Premium fitness studio dedicated to transforming lives through
              expert training, powerful community, and an unwavering commitment to
              your health journey.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-card-foreground">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 font-serif text-sm font-bold uppercase tracking-wider text-card-foreground">
              Newsletter
            </h4>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Stay updated with our latest classes, events, and fitness tips.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-10 pr-3 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2.5 font-serif text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:scale-105"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Forge Fitness. This is a fictional concept website created for portfolio demonstration.
          </p>
        </div>
      </div>
    </footer>
  )
}
