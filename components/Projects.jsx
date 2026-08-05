'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SectionTitle } from './Reveal';
import { projects } from '@/lib/data';

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <SectionTitle kicker="03. What I've built" title="Featured Projects" />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
            className="glass glow-border group relative overflow-hidden rounded-2xl p-8"
          >
            <div
              className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${p.gradient} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
            />
            <p className="font-mono text-xs uppercase tracking-widest text-accent2">{p.tag}</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-100 transition-colors group-hover:text-accent2">
              {p.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {p.points.map((pt, j) => (
                <li key={j} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                  <span className="mt-0.5 text-accent2">▹</span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 text-center"
      >
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent2 px-8 py-3.5 font-semibold text-white shadow-lg shadow-accent/30 transition-transform duration-300 hover:scale-105"
        >
          More Projects
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </Link>
      </motion.div>
    </section>
  );
}
