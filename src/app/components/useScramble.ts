'use client';

import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}#$%&*';

export function useScramble(text: string, active: boolean, duration = 900) {
  const [output, setOutput] = useState(() => text.replace(/\S/g, ' '));

  useEffect(() => {
    if (!active) {
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(progress * text.length);
      setOutput(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || index < revealed) {
              return char;
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(''),
      );
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, active, duration]);

  return output;
}
