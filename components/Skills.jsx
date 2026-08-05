'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionTitle } from './Reveal';
import { skillGroups, tools } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

function TiltCard({ group, index }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  /* 3D tilt + cursor glow */
  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !window.matchMedia('(hover: hover)').matches) return;

    const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rotX((0.5 - py) * 10);
      rotY((px - 0.5) * 10);
      if (glow) {
        glow.style.background = `radial-gradient(400px circle at ${e.clientX - r.left}px ${
          e.clientY - r.top
        }px, rgba(139,92,246,0.25), rgba(6,182,212,0.12) 40%, transparent 65%)`;
      }
    };
    const onLeave = () => {
      rotX(0);
      rotY(0);
      if (glow) glow.style.background = 'transparent';
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  /* entrance: card flips up, then its chips pop in — one trigger per card */
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: 'top 88%', once: true }
      });
      tl.fromTo(
        card,
        { y: 80, opacity: 0, rotationX: -15, transformOrigin: 'center bottom' },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.9, ease: 'power4.out' }
      ).fromTo(
        card.querySelectorAll('[data-skill-chip]'),
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          stagger: { each: 0.05, from: 'random' },
          ease: 'back.out(2.2)'
        },
        '-=0.45'
      );
    }, card);
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ perspective: '1000px' }}>
      <div
        ref={cardRef}
        className="glass glow-border relative h-full overflow-hidden rounded-2xl p-7 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div ref={glowRef} className="pointer-events-none absolute inset-0" />
        <div className="flex items-center gap-4" style={{ transform: 'translateZ(30px)' }}>
          <div
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${group.gradient} text-2xl shadow-lg`}
          >
            <span>{group.icon}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-100">{group.title}</h3>
        </div>
        <div className="mt-5 flex flex-wrap gap-2" style={{ transform: 'translateZ(20px)' }}>
          {group.items.map((item) => (
            <span
              key={item}
              data-skill-chip
              className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition-all duration-300 hover:border-accent/60 hover:bg-accent/15 hover:text-white hover:shadow-[0_0_16px_rgba(139,92,246,0.35)]"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="pointer-events-none absolute right-5 top-4 font-mono text-4xl font-extrabold text-white/5">
          0{index + 1}
        </span>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionTitle kicker="04. What I work with" title="Skills" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <TiltCard key={g.title} group={g} index={i} />
        ))}
      </div>

      {/* marquee */}
      <div className="relative mt-16 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-4">
          {[...tools, ...tools].map((t, i) => (
            <span
              key={i}
              className="glass whitespace-nowrap rounded-full px-5 py-2 font-mono text-sm text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
