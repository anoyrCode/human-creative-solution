'use client';

import { motion } from 'framer-motion';
import { CSSProperties } from 'react';

interface Props {
  text: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  stagger?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function LetterReveal({
  text,
  className = '',
  style,
  delay = 0,
  duration = 0.65,
  stagger = 0.04,
}: Props) {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={className} style={style} aria-label={text}>
      {words.map((word, wi) => {
        const wordChars = word.split('');
        return (
          <span
            key={wi}
            style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
          >
            {wordChars.map((char) => {
              const i = charIndex++;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: '0.5em', filter: 'blur(3px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-10% 0%' }}
                  transition={{ delay: delay + i * stagger, duration, ease }}
                  className="inline-block"
                  aria-hidden
                  style={{ willChange: 'transform, filter, opacity' }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wi < words.length - 1 && <span aria-hidden>&nbsp;</span>}
          </span>
        );
      })}
    </span>
  );
}
