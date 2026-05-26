"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Code2, 
  Server, 
  Brain, 
  Layers, 
  Wrench,
  Sparkles
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    skills: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "MUI", "SCSS"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    skills: ["Node.js", "Express.js", "REST APIs", "GraphQL"],
  },
  {
    title: "AI / GenAI",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    skills: ["Prompt Engineering", "OpenAI API", "Claude AI", "AI Chat UI", "Summarization Systems", "Smart Suggestions"],
  },
  {
    title: "System Design",
    icon: Layers,
    color: "from-orange-500 to-red-500",
    skills: ["Micro Frontend Architecture", "Scalable Frontend Architecture", "Performance Optimization", "State Management", "Code Splitting", "Lazy Loading", "Caching Strategies"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-yellow-500 to-amber-500",
    skills: ["GitHub", "GitLab", "Jira", "SonarQube", "Redis", "Cursor AI", "VS Code"],
  },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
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
              className="text-primary text-sm font-medium tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Technical Skills
              <Sparkles className="h-4 w-4" />
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 text-balance"
            >
              My Tech Arsenal
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty"
            >
              A comprehensive toolkit spanning frontend mastery, backend proficiency, 
              and cutting-edge AI integration capabilities.
            </motion.p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="glass rounded-2xl p-6 group relative overflow-hidden"
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5`}>
                    <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                      <category.icon className="h-6 w-6 text-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary/50 text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Languages Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-12 glass rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4 text-center">Languages & Core Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["HTML", "CSS", "JavaScript", "TypeScript", "SCSS", "MongoDB", "MySQL"].map((lang, index) => (
                <motion.div
                  key={lang}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 font-medium"
                >
                  {lang}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
