'use client';

import Reveal, { SectionTitle } from './Reveal';
import { profile } from '@/lib/data';

export default function Contact() {
  return (
    <section id="contact" className="section-pad text-center">
      <SectionTitle kicker="05. What's next" title="Get In Touch" />
      <Reveal delay={0.1}>
        <p className="mx-auto max-w-xl text-lg text-slate-400">
          I&apos;m open to new opportunities and interesting projects. Whether you have a question
          or just want to say hi — my inbox is always open.
        </p>
      </Reveal>
      <Reveal delay={0.25}>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block rounded-lg bg-gradient-to-r from-accent to-accent2 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-accent/30 transition-transform hover:scale-105"
        >
          Say Hello 👋
        </a>
      </Reveal>
      <Reveal delay={0.4}>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-slate-400">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent2">
            {profile.email}
          </a>
          <span className="hidden text-slate-700 md:inline">|</span>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-accent2">
            {profile.phone}
          </a>
          <span className="hidden text-slate-700 md:inline">|</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent2"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
      <footer className="mt-24 border-t border-white/5 pt-8 font-mono text-sm text-slate-600">
        <p>
          Designed & built by <span className="gradient-text font-semibold">{profile.name}</span> ·{' '}
          {profile.location}
        </p>
      </footer>
    </section>
  );
}
