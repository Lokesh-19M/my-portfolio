"use client";

import { motion } from 'framer-motion'

export default function ExperienceTimeline() {
  const experiences = [
    {
      title: 'Junior Software Engineer',
      company: 'Aggregate Intelligence',
      period: 'Jun 2025 – Present',
      type: 'Full-time',
      description: 'Developing innovative solutions in data analysis and automation.'
    },
    {
      title: 'Software Engineer Intern',
      company: 'Aggregate Intelligence',
      period: 'Sep 2024 – Jun 2025',
      type: 'Internship',
      description: 'Focused on Regex, Data Analysis, and Python automation.'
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

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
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
          Experience
        </motion.h2>
        <div className="relative max-w-2xl mx-auto">
          {/* Timeline line */}
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-blue-400"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <motion.div key={index} variants={itemVariants} className="relative mb-12 pl-20">
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-4 w-4 h-4 bg-purple-400 rounded-full border-4 border-slate-950"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + index * 0.2, duration: 0.4 }}
                ></motion.div>

                {/* Card */}
                <motion.div
                  className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-6 hover:bg-slate-800/50 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
                  <p className="text-purple-400 mb-2">{exp.company} • {exp.type}</p>
                  <p className="text-slate-400 text-sm mb-3">{exp.period}</p>
                  <p className="text-slate-300">{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
