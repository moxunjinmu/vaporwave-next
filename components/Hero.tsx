'use client';

import { motion } from 'framer-motion';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="sun"
        animate={{
          scale: [1, 1.05, 1],
          filter: ['blur(2px)', 'blur(3px)', 'blur(2px)'],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        DREAM<br />WALKER
      </motion.h1>

      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        穿越复古未来的边界
      </motion.p>

      <motion.a
        href="#works"
        className="hero-cta"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        whileHover={{ y: -2 }}
      >
        <span>↓</span> 探索虚拟空间
      </motion.a>
    </section>
  );
}
