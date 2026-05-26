"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AI Chat Application",
    description: "A modern AI-powered chat interface with real-time responses, smart suggestions, and text summarization capabilities.",
    image: "/projects/ai-chat.jpg",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Pharmacy ERP Dashboard",
    description: "Comprehensive pharmacy management system with inventory tracking, sales analytics, and automated reporting.",
    image: "/projects/pharmacy-erp.jpg",
    tags: ["React.js", "Redux", "Highcharts", "GraphQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Analytics Admin Panel",
    description: "Data-driven admin dashboard with real-time analytics, user management, and customizable reporting modules.",
    image: "/projects/analytics.jpg",
    tags: ["Next.js", "Chart.js", "REST API", "MUI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    title: "HR Management Platform",
    description: "End-to-end HR solution featuring employee management, attendance tracking, and performance analytics.",
    image: "/projects/hr-platform.jpg",
    tags: ["React.js", "Node.js", "MongoDB", "Redux"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    title: "Smart Suggestion System",
    description: "AI-powered recommendation engine using prompt engineering and LLM integration for intelligent suggestions.",
    image: "/projects/smart-suggest.jpg",
    tags: ["TypeScript", "Claude API", "Prompt Engineering"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    title: "Micro Frontend Architecture",
    description: "Scalable micro-frontend solution enabling independent deployment and development of application modules.",
    image: "/projects/micro-frontend.jpg",
    tags: ["React.js", "Module Federation", "Webpack"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary text-sm font-medium tracking-wider uppercase"
            >
              Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-balance"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty"
            >
              A showcase of projects demonstrating expertise in modern web development, 
              AI integration, and scalable architecture.
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className={`glass rounded-2xl overflow-hidden group ${
                  project.featured ? "md:col-span-1 lg:col-span-1" : ""
                }`}
              >
                {/* Project Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Layers className="h-16 w-16 text-primary/30" />
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a href={project.liveUrl}>
                        <ExternalLink className="h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2" asChild>
                      <a href={project.githubUrl}>
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                  {project.featured && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-md bg-secondary/50 text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" className="group" asChild>
              <a href="https://github.com/Khan3firoz" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5 mr-2" />
                View More on GitHub
                <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
