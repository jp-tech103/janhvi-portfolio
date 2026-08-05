'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-mono text-lg font-semibold">
          <span className="gradient-text">&lt;JP /&gt;</span>
        </a>
        <ul className="hidden gap-8 md:flex">
          {links.map((l, i) => (
            <motion.li
              key={l}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <a
                href={`#${l.toLowerCase()}`}
                className="text-sm text-slate-300 transition-colors hover:text-accent2"
              >
                {l}
              </a>
            </motion.li>
          ))}
        </ul>
        <button
          aria-label="Menu"
          className="md:hidden text-slate-300"
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass mt-2 flex flex-col gap-4 px-6 py-6 md:hidden"
        >
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-accent2"
              >
                {l}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  );
}
