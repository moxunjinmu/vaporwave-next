'use client';

import { motion } from 'framer-motion';
import { navItems } from '@/lib/data';
import './Header.css';

export function Header() {
  return (
    <motion.header
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="logo">MEMORY.DREAM</div>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
