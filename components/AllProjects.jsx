'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Cursor from './Cursor';
import { allProjects, profile } from '@/lib/data';

const linkMeta = {
  website: {
    label: 'Website',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  },
  appstore: {
    label: 'App Store',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    )
  },
  playstore: {
    label: 'Google Play',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 20.5V3.5c0-.6.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.75-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.7.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
      </svg>
    )
  }
};

export default function AllProjects() {
  return (
    <main className="relative min-h-screen">
      <Cursor />

      {/* background blobs */}
      <div className="pointer-events-none fixed inset-0">
        <div className="animate-blob absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
        <div className="animate-blob absolute top-1/2 right-0 h-96 w-96 rounded-full bg-accent2/15 blur-[120px] [animation-delay:4s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="section-pad relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-sm text-slate-400 transition-colors hover:text-accent2"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Back to Home
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 font-mono text-sm text-accent2"
        >
          All the things I&apos;ve shipped
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-2 text-4xl font-extrabold md:text-6xl"
        >
          Projects<span className="gradient-text">.</span>
        </motion.h1>

        <div className="mt-16 space-y-10">
          {allProjects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
              className="glass glow-border group relative overflow-hidden rounded-2xl p-8 md:p-10"
            >
              <div
                className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${p.gradient} opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-35`}
              />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent2">{p.tag}</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-100 transition-colors group-hover:text-accent2 md:text-3xl">
                    {p.title}
                  </h2>
                </div>
                <span className="font-mono text-5xl font-extrabold text-white/5">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-4 max-w-3xl text-slate-400">{p.description}</p>

              <ul className="mt-5 space-y-2.5">
                {p.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                    <span className="mt-0.5 shrink-0 text-accent2">▹</span>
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

              {Object.keys(p.links).length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {Object.entries(p.links).map(([key, url]) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-accent/60 hover:bg-accent/15 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                    >
                      {linkMeta[key].icon}
                      {linkMeta[key].label}
                    </a>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        <footer className="mt-24 border-t border-white/5 pt-8 text-center font-mono text-sm text-slate-600">
          <p>
            Designed & built by <span className="gradient-text font-semibold">{profile.name}</span>
          </p>
        </footer>
      </div>
    </main>
  );
}
