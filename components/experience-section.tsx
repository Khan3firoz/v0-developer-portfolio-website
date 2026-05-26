"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Calendar, MapPin, ChevronRight } from "lucide-react"

const experiences = [
  {
    company: "Ailoitte Technologies",
    role: "Frontend Developer",
    period: "March 2024 – Present",
    location: "India",
    projects: ["Pharmacy ERP", "Pocket HR", "Bricko ERP", "Guardian Bubbles", "Krishirata"],
    highlights: [
      "Delivered high-impact features using Next.js, Redux, Styled Components, Highcharts, GraphQL, and RESTful APIs",
      "Built AI-powered features like text summarization and smart suggestions",
      "Designed reusable prompt templates for consistent LLM responses",
      "Integrated AI chat interfaces into web applications",
      "Conducted code reviews and implemented automated testing using Jest",
      "Detected vulnerabilities using SonarQube",
    ],
    isAI: true,
  },
  {
    company: "Previous Company",
    role: "React Developer",
    period: "May 2022 – Jan 2024",
    location: "India",
    projects: ["MPP Global", "Pharmacy App", "SmartKartTV", "Snagashyft", "Gats", "Shibuki"],
    highlights: [
      "Delivered features using React.js, Redux, micro-frontend architecture with strong focus on scalability",
      "Created and integrated RESTful APIs using Swagger",
      "Worked in core sustenance team to fix production issues",
      "Mentored junior developers on technical and code quality standards",
    ],
    isAI: false,
  },
  {
    company: "Previous Company",
    role: "React Developer",
    period: "Mar 2021 – May 2022",
    location: "India",
    projects: ["B-soft"],
    highlights: [
      "Developed and maintained efficient, reusable, and reliable code meeting 100% business requirements",
      "Spearheaded backend server development using Node.js for Arduino hardware communication",
      "Assisted junior developers and reported bugs",
    ],
    isAI: false,
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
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
              Career Journey
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-balance"
            >
              Professional Experience
            </motion.h2>
          </div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0 ? "md:pr-8 md:text-right md:ml-0 md:mr-auto md:w-1/2" : "md:pl-8 md:ml-auto md:w-1/2"
                } pl-8 md:pl-0`}
              >
                {/* Timeline Dot */}
                <div className={`absolute top-0 ${index % 2 === 0 ? "left-0 md:left-auto md:-right-3" : "left-0 md:-left-3"} w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center`}>
                  <div className="w-3 h-3 rounded-full bg-background" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`glass rounded-2xl p-6 relative overflow-hidden ${exp.isAI ? "border-primary/30" : ""}`}
                >
                  {exp.isAI && (
                    <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-primary to-accent text-xs font-medium rounded-bl-lg text-primary-foreground">
                      AI Integration
                    </div>
                  )}

                  {/* Header */}
                  <div className={`flex flex-col ${index % 2 === 0 ? "md:items-end" : "md:items-start"}`}>
                    <div className="flex items-center gap-2 text-primary mb-1">
                      <Building2 className="h-4 w-4" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{exp.role}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Projects */}
                  <div className={`mb-4 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    <span className="text-sm text-muted-foreground">Projects:</span>
                    <div className={`flex flex-wrap gap-2 mt-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.projects.map((project) => (
                        <span
                          key={project}
                          className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary"
                        >
                          {project}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.highlights.slice(0, 3).map((highlight, i) => (
                      <li
                        key={i}
                        className={`text-sm text-muted-foreground flex items-start gap-2 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                      >
                        <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
            className="mt-16 max-w-2xl mx-auto"
          >
            <div className="glass rounded-2xl p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Education</h3>
              <p className="text-primary font-medium">Bachelor of Technology (CSE)</p>
              <p className="text-muted-foreground">Vishveshwarya Group of Institutions, Ghaziabad UP, India</p>
              <p className="text-sm text-muted-foreground mt-1">July 2016 – Aug 2020</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
