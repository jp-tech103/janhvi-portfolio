'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { profile } from '@/lib/data';

/* Magnetic button — pulls toward the cursor like gsap.com buttons */
function Magnetic({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} data-magnetic className="inline-block will-change-transform">
      {children}
    </div>
  );
}

function useTyping(words, speed = 90, pause = 1600) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx % words.length];
    let timeout;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTyping(profile.typingRoles);
  const blobsRef = useRef(null);

  /* blobs drift toward the cursor (parallax) */
  useEffect(() => {
    const wrap = blobsRef.current;
    if (!wrap || !window.matchMedia('(hover: hover)').matches) return;
    const blobs = wrap.querySelectorAll('[data-blob]');
    const setters = [...blobs].map((b, i) => ({
      x: gsap.quickTo(b, 'x', { duration: 1.2 + i * 0.3, ease: 'power3.out' }),
      y: gsap.quickTo(b, 'y', { duration: 1.2 + i * 0.3, ease: 'power3.out' }),
      depth: (i + 1) * 22
    }));
    const onMove = (e) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      setters.forEach((s) => {
        s.x(cx * s.depth * 2);
        s.y(cy * s.depth * 2);
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* animated gradient blobs */}
      <div ref={blobsRef} className="pointer-events-none absolute inset-0">
        <div data-blob className="animate-blob absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/25 blur-[120px]" />
        <div data-blob className="animate-blob absolute top-1/3 right-0 h-96 w-96 rounded-full bg-accent2/20 blur-[120px] [animation-delay:4s]" />
        <div data-blob className="animate-blob absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-accent3/20 blur-[120px] [animation-delay:8s]" />
        {/* grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="section-pad relative z-10 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 font-mono text-accent2"
        >
          Hi, my name is
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-5xl font-extrabold leading-tight md:text-7xl"
        >
          {profile.name}<span className="gradient-text">.</span>
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-3xl font-bold text-slate-400 md:text-5xl"
        >
          I&apos;m a <span className="gradient-text">{typed}</span>
          <span className="animate-pulse text-accent2">|</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="mt-6 max-w-2xl text-lg text-slate-400"
        >
          {profile.summary}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Magnetic>
            <a
              href="#projects"
              className="inline-block rounded-lg bg-gradient-to-r from-accent to-accent2 px-7 py-3 font-semibold text-white shadow-lg shadow-accent/30"
            >
              View My Work
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="glow-border glass inline-block rounded-lg px-7 py-3 font-semibold text-slate-200"
            >
              Get In Touch
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-slate-600 p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-accent2" />
        </motion.div>
      </motion.div>
    </section>
  );
}
