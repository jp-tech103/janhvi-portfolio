'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({ children, delay = 0, y = 40, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

/* GSAP char-split title — each letter flips up like gsap.com text reveals */
export function SectionTitle({ kicker, title }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-kicker]', {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 0,
        x: -30,
        duration: 0.6,
        ease: 'power3.out'
      });
      gsap.from('[data-char]', {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        yPercent: 120,
        rotationX: -90,
        opacity: 0,
        duration: 0.8,
        stagger: 0.045,
        ease: 'back.out(1.8)'
      });
      gsap.from('[data-dot]', {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        scale: 0,
        rotation: 360,
        delay: 0.4,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)'
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <p data-kicker className="mb-2 font-mono text-sm text-accent2">
        {kicker}
      </p>
      <h2
        className="mb-12 text-3xl font-bold md:text-4xl"
        style={{ perspective: '400px' }}
        aria-label={title}
      >
        {title.split('').map((c, i) => (
          <span
            key={i}
            data-char
            aria-hidden="true"
            className="inline-block will-change-transform"
            style={{ transformOrigin: 'center bottom' }}
          >
            {c === ' ' ? '\u00A0' : c}
          </span>
        ))}
        <span data-dot className="gradient-text inline-block">
          {' '}.
        </span>
      </h2>
    </div>
  );
}
