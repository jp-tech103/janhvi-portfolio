'use client';

import { motion } from 'framer-motion';
import Reveal, { SectionTitle } from './Reveal';
import { experience, achievement } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <SectionTitle kicker="02. Where I've worked" title="Experience" />
      <div className="relative border-l-2 border-accent/30 pl-8 md:pl-12">
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-gradient-to-r from-accent to-accent2 shadow-lg shadow-accent/50"
        />
        <Reveal>
          <div className="glass glow-border rounded-2xl p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-100">
                {experience.role} <span className="gradient-text">@ {experience.company}</span>
              </h3>
              <p className="font-mono text-sm text-slate-500">{experience.period}</p>
            </div>
            <p className="mt-1 text-sm text-slate-500">{experience.location}</p>
            <ul className="mt-6 space-y-3">
              {experience.points.map((p, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex gap-3 text-slate-400"
                >
                  <span className="mt-1 text-accent2">▹</span>
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8">
          <div className="glass rounded-2xl border-l-4 border-accent3 p-6">
            <p className="font-mono text-sm text-accent3">🏆 Achievement</p>
            <h4 className="mt-1 font-bold text-slate-100">
              {achievement.title} · {achievement.org}
            </h4>
            <p className="mt-2 text-sm text-slate-400">{achievement.detail}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
