'use client';

import { motion } from 'framer-motion';
import type { Card as CardType } from '@/lib/types';
import { useScrollAnimation } from '@/lib/hooks';
import './CardGrid.css';

interface CardProps {
  card: CardType;
  index: number;
}

function Card({ card, index }: CardProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      className={`card ${isVisible ? 'visible' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="card-icon"
        style={{
          background: [
            'linear-gradient(135deg, var(--pink), var(--purple))',
            'linear-gradient(135deg, var(--cyan), #00b4d8)',
            'linear-gradient(135deg, var(--yellow), #ff9500)',
            'linear-gradient(135deg, var(--purple), var(--pink))',
            'linear-gradient(135deg, #00f5d4, #00b4d8)',
            'linear-gradient(135deg, var(--pink), var(--yellow))',
          ][index % 6],
        }}
      >
        {card.icon}
      </div>
      <h3>{card.title}</h3>
      <p>{card.description}</p>
      <span className="card-tag">{card.tags.join(' / ')}</span>
    </motion.div>
  );
}

interface CardGridProps {
  cards: CardType[];
}

export function CardGrid({ cards }: CardGridProps) {
  return (
    <section className="section" id="works">
      <p className="section-label">// SELECTED WORKS</p>
      <h2 className="section-title">数字梦境档案</h2>
      <div className="card-grid">
        {cards.map((card, index) => (
          <Card key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  );
}
