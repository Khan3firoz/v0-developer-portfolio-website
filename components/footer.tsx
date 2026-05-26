"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Khan3firoz",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/firoz-khan-64686015b/",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:khan3firoz@gmail.com",
    icon: Mail,
  },
]

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/10 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.a
              href="#"
              className="text-2xl font-bold text-gradient inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              FK.
            </motion.a>
            <p className="text-muted-foreground text-sm max-w-xs">
              Frontend-focused Full Stack Engineer building scalable, 
              high-performance web applications with modern AI integrations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <link.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-4">
              khan3firoz@gmail.com
            </p>
            <p className="text-muted-foreground text-sm">
              +91-9410837024
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            © {currentYear} Firoz Khan. Built with{" "}
            <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using Next.js
          </p>
          <p className="text-muted-foreground text-sm">
            Designed & Developed by Firoz Khan
          </p>
        </div>
      </div>
    </footer>
  )
}
