"use client";

import { motion } from 'framer-motion'

export default function ProjectShowcase() {
  const projects = [
    {
      title: 'LinguaFlow AI',
      tag: 'Full Stack AI Application',
      description: 'An immersive language learning platform offering AI-driven conversations in Spanish, French, and German. Features real-time voice feedback and scenario-based practice.',
      techStack: ['React', 'Next.js', 'OpenAI API', 'Tailwind CSS'],
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Automated Data Extraction Pipeline',
      tag: 'Data Engineering & Automation',
      description: 'A scalable Python pipeline for RV Park data. Handles proxy rotation, CAPTCHA solving, and processes 11,000+ profile IDs with 99% accuracy.',
      techStack: ['Python', 'Pandas', 'Selenium', 'SQL'],
      gradient: 'from-green-500 to-black'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <motion.section
      className="py-20 bg-slate-950"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured Projects
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg overflow-hidden hover:bg-slate-800/50 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {/* Project Visual Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                {/* Simple placeholder pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/30 text-6xl font-mono">
                    {project.title.split(' ').map(word => word[0]).join('')}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-purple-400 text-sm mb-3">{project.tag}</p>
                <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
