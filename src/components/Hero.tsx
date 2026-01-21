"use client";

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <motion.section
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">
        <motion.h1
          className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-purple-600 bg-clip-text text-transparent mb-4 glow-text"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Lokesh M
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-slate-300 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Junior Software Engineer @ Aggregate Intelligence
        </motion.p>
        <motion.p
          className="text-lg md:text-xl text-slate-400 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Aspiring Developer | Exploring Python & SQL | Driven to Learn and Create Innovative Solutions
        </motion.p>
        <motion.p
          className="text-base text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Coimbatore, Tamil Nadu, India
        </motion.p>
      </div>
    </motion.section>
  )
}
