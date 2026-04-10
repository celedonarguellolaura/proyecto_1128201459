'use client';

import { motion } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';

interface HolaMundoProps {
  title: string;
  subtitle: string;
  description: string;
}

export default function HolaMundo({ title, subtitle, description }: HolaMundoProps) {
  const totalLetters = title.length;
  const baseDelay = totalLetters * 0.07;

  return (
    <div className="relative flex flex-col items-center justify-center text-center px-6 select-none">

      {/* Halo de fondo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Etiqueta superior */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-8 px-4 py-1.5 rounded-full border border-white/10 text-white/30 text-xs tracking-[0.2em] uppercase font-light"
      >
        TypeScript · Next.js · Vercel
      </motion.div>

      {/* Título principal animado */}
      <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-display font-bold leading-none tracking-tight text-white mb-6">
        <AnimatedText text={title} />
      </h1>

      {/* Línea decorativa */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: baseDelay + 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-48 h-px mb-6"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(139,92,246,0.7), transparent)',
        }}
      />

      {/* Subtítulo */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: baseDelay + 0.4, duration: 0.7 }}
        className="text-base md:text-lg text-white/40 font-light tracking-[0.15em] uppercase mb-4"
      >
        {subtitle}
      </motion.p>

      {/* Descripción */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: baseDelay + 0.8, duration: 0.9 }}
        className="text-sm text-white/20 font-light max-w-xs"
      >
        {description}
      </motion.p>

      {/* Indicador de estado */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: baseDelay + 1.2, duration: 0.5 }}
        className="mt-12 flex items-center gap-2 text-xs text-white/20 font-mono"
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-emerald-400"
          style={{ boxShadow: '0 0 6px rgba(52,211,153,0.8)' }}
        />
        sistema operativo
      </motion.div>
    </div>
  );
}
