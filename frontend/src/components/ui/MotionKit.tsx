'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
 * MagneticButton — Pointer-fine magnetic pull with accessible keyboard support
 * ========================================================================== */
interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'gold' | 'outline' | 'teal' | 'navy';
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  variant = 'gold',
  type = 'button',
  disabled = false,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || disabled) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

  const variantMap = {
    gold: 'bg-[#F4B942] text-[#0A1128] hover:bg-[#FAD06C] shadow-[0_12px_32px_rgba(244,185,66,0.28)]',
    outline:
      'border border-[#F7F5F0]/28 bg-[#121C3D]/55 text-[#F7F5F0] hover:border-[#F4B942] hover:text-[#F4B942] backdrop-blur-md',
    teal: 'bg-[#2EC4B6] text-[#0A1128] hover:bg-[#52D6CA] shadow-[0_12px_30px_rgba(46,196,182,0.25)]',
    navy: 'bg-[#0A1128] text-[#F7F5F0] hover:bg-[#17244D] shadow-[0_12px_30px_rgba(10,17,40,0.22)]',
  };

  const classes = `${baseStyles} ${variantMap[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};

/* ============================================================================
 * TiltCard — 3D Perspective Tilt + Radial Specular Spotlight
 * ========================================================================== */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  spotlight = 'rgba(244, 185, 66, 0.16)',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    setTilt({
      rx: ((py - 50) / 50) * -5,
      ry: ((px - 50) / 50) * 5,
      x: px,
      y: py,
      active: true,
    });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, x: 50, y: 50, active: false });

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={
        reduced
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: tilt.active ? 'transform 0.12s ease-out' : 'transform 0.45s ease-out',
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.x}% ${tilt.y}%, ${spotlight}, transparent 62%)`,
        }}
      />
      {children}
    </div>
  );
};

/* ============================================================================
 * WordReveal — GSAP Word-by-Word Masked Headline Reveal
 * ========================================================================== */
interface WordRevealProps {
  text: string;
  highlightWords?: string[];
  highlightClass?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  highlightWords = [],
  highlightClass = 'text-gold-clarity',
  as = 'h2',
  className = '',
  immediate = false,
}) => {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = el.querySelectorAll<HTMLElement>('.vr-word-inner');
    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          words,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.055,
            ease: 'power3.out',
            delay: 0.1,
          },
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.045,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, text]);

  const Tag = as;
  const tokens = text.split(' ');
  const hlSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag ref={containerRef} className={className}>
      {tokens.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
        const isHl = hlSet.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
          >
            <span className={`vr-word-inner inline-block ${isHl ? highlightClass : ''}`}>
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};

/* ============================================================================
 * PageShell — Smooth Framer Motion Page Entrance
 * ========================================================================== */
export const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0.98, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
