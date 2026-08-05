'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Reveal, { SectionTitle } from './Reveal';
import { profile, stats, education } from '@/lib/data';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const duration = 1400;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref} className="gradient-text text-4xl font-extrabold md:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section-pad">
      <SectionTitle kicker="01. Who I am" title="About Me" />
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3" delay={0.1}>
          <p className="text-lg leading-relaxed text-slate-400">{profile.summary}</p>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">
            Currently at <span className="text-slate-200">Nimblechapps Pvt. Ltd.</span>, I lead a
            team of 6 developers across parallel projects — owning everything from task planning
            and code reviews to client discussions, while shipping production-ready features for
            Web and Mobile.
          </p>
          <div className="glass mt-8 rounded-xl p-6">
            <p className="font-mono text-sm text-accent2">Education</p>
            <p className="mt-2 font-semibold text-slate-200">{education.degree}</p>
            <p className="text-slate-400">{education.school}</p>
            <p className="text-sm text-slate-500">
              {education.period} · {education.detail}
            </p>
          </div>
        </Reveal>
        <div className="md:col-span-2 grid grid-cols-2 content-start gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.15 + i * 0.1}>
              <div className="glass rounded-xl p-6 text-center transition-transform duration-300 hover:-translate-y-1">
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
