'use client';

import { motion } from 'framer-motion';
import type { ContactButton } from '@/lib/types';
import { useScrollAnimation } from '@/lib/hooks';
import './Contact.css';

interface ContactProps {
  buttons: ContactButton[];
}

export function Contact({ buttons }: ContactProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="contact-section" id="contact">
      <motion.p
        className="section-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        // GET IN TOUCH
      </motion.p>

      <motion.h2
        className="contact-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        LET&apos;S CREATE
      </motion.h2>

      <motion.p
        className="contact-sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        准备好一起构建数字世界了吗？
      </motion.p>

      <motion.div
        ref={ref}
        className="contact-links"
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {buttons.map((button) => (
          <motion.a
            key={button.label}
            href={button.href}
            className={`contact-btn ${button.primary ? 'primary' : ''}`}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
          >
            <span>{button.icon}</span> {button.label}
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
