'use client';

import { motion } from 'framer-motion';
import type { Stat } from '@/lib/types';
import { useScrollAnimation } from '@/lib/hooks';
import './About.css';

interface AboutProps {
  stats: Stat[];
}

export function About({ stats }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="section about-section" id="about">
      <div className="about-grid">
        <div className="about-visual">
          <motion.div
            className="glitch-frame"
            animate={{
              x: [0, -5, 5, -3, 0],
              rotate: [0, -2, 2, 1, 0],
              filter: ['none', 'hue-rotate(90deg)', 'hue-rotate(-90deg)', 'none'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              times: [0, 0.92, 0.94, 0.96, 1],
            }}
          />
        </div>

        <motion.div
          ref={ref}
          className={`about-text ${isVisible ? 'visible' : ''}`}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label">// ABOUT ME</p>
          <h2>我是谁？</h2>
          <p>一名沉浸在数字美学中的创意开发者。从像素艺术到三维空间，我一直在探索技术与艺术的边界。</p>
          <p>相信每一个界面都是通往另一个世界的窗口，而每一个动效都是情感的脉动。</p>
          <div className="stat-row">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <div className="stat-num">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
