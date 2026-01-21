"use client";

import { motion } from 'framer-motion'

export default function SkillsBentoGrid() {
  const skillsData = [
    {
      category: 'Languages',
      items: ['Python', 'SQL', 'JavaScript'],
      color: 'from-blue-400 to-purple-400'
    },
    {
      category: 'Core Skills',
      items: ['Web Scraping', 'Data Analysis', 'Regex', 'Git', 'Ubuntu'],
      color: 'from-purple-400 to-pink-400'
    },
    {
      category: 'Certifications',
      items: ['Python (Basic) - HackerRank', 'SQL (Basic) - HackerRank'],
      color: 'from-green-400 to-blue-400'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
          Skills & Certifications
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg p-6 hover:bg-slate-800/50 transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className={`text-xl font-semibold mb-4 bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}>
                {skill.category}
              </h3>
              <ul className="space-y-2">
                {skill.items.map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="text-slate-300 flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * idx, duration: 0.4 }}
                  >
                    <span className={`w-2 h-2 rounded-full mr-3 bg-gradient-to-r ${skill.color}`}></span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
