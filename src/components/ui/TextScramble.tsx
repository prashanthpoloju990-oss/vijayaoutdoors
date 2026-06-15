/**
 * TextScramble — scrambles letters before revealing final text on mount.
 * TO REMOVE: delete this file + replace <TextScramble text="Founders." /> with "Founders." in index.tsx
 */
import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!&%";

interface Props {
  text: string;
  className?: string;
  /** Delay in ms before scramble starts (default 400) */
  delay?: number;
}

export function TextScramble({ text, className, delay = 400 }: Props) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    let rafId: number;
    let timerId: ReturnType<typeof setTimeout>;

    const animate = () => {
      const result = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          const revealAt = Math.floor((i / text.length) * totalFrames * 0.65);
          if (frame > revealAt + 6) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(result);
      frame++;

      if (frame <= totalFrames) {
        rafId = requestAnimationFrame(animate);
      } else {
        setDisplay(text);
      }
    };

    timerId = setTimeout(() => {
      rafId = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}
