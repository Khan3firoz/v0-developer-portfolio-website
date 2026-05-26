"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Brain, 
  MessageSquare, 
  Sparkles, 
  Wand2, 
  FileText, 
  Lightbulb,
  Cpu,
  Zap
} from "lucide-react"

const aiCapabilities = [
  {
    icon: Wand2,
    title: "Prompt Engineering",
    description: "Crafting optimized prompts for consistent, high-quality LLM responses across applications.",
  },
  {
    icon: Cpu,
    title: "LLM Integration",
    description: "Seamless integration of large language models into production web applications.",
  },
  {
    icon: Brain,
    title: "OpenAI API",
    description: "Expert implementation of OpenAI's GPT models for intelligent features and automation.",
  },
  {
    icon: Sparkles,
    title: "Claude Integration",
    description: "Building sophisticated AI experiences using Anthropic's Claude for complex reasoning tasks.",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Interfaces",
    description: "Creating intuitive, responsive chat UIs with real-time AI-powered conversations.",
  },
  {
    icon: Lightbulb,
    title: "Smart Suggestions",
    description: "Implementing intelligent recommendation systems that adapt to user behavior.",
  },
  {
    icon: FileText,
    title: "Text Summarization",
    description: "Automated content summarization for improved user experience and information processing.",
  },
  {
    icon: Zap,
    title: "AI Automation",
    description: "Streamlining workflows with AI-powered automation and intelligent task handling.",
  },
]

export function AISection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="ai" className="py-20 md:py-32 relative overflow-hidden">
      {/* Futuristic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm mb-4"
            >
              <Brain className="h-4 w-4" />
              AI & Innovation
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance"
            >
              <span className="text-gradient">AI-Powered</span> Development
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty"
            >
              Leveraging cutting-edge AI technologies to build intelligent, 
              adaptive user experiences that transform how users interact with applications.
            </motion.p>
          </div>

          {/* AI Capabilities Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {aiCapabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 group relative overflow-hidden"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:animate-glow">
                    <capability.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    {capability.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {capability.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* AI Highlight Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-12 glass rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold mb-2">Building the Future with AI</h3>
                <p className="text-muted-foreground max-w-xl text-pretty">
                  From intelligent chatbots to automated workflows, I bring AI capabilities 
                  to web applications that enhance user experience and drive business value.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center"
                >
                  <Brain className="h-8 w-8 text-primary" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
