/**
 * CountUp — animates a stat string like "50,000+" or "₹84M+" counting up from 0.
 * TO REMOVE: delete this file + replace <CountUp value={n} .../> back to {n} in stats sections.
 */
import { useEffect, useRef, useState } from "react";

/** Parse "₹84M+" → { prefix:"₹", num:84, suffix:"M+" } */
function parse(s: string) {
  const m = s.match(/^([^0-9]*)([0-9,]+)([^0-9]*)$/);
  if (!m) return { prefix: "", num: 0, suffix: s };
  return { prefix: m[1], num: parseInt(m[2].replace(/,/g, ""), 10), suffix: m[3] };
}

/** Format number back with commas if original had them */
function fmt(n: number, hasCommas: boolean) {
  return hasCommas ? n.toLocaleString("en-IN") : String(n);
}

interface Props {
  value: string;        // e.g. "50,000+" or "₹84M+"
  className?: string;
  style?: React.CSSProperties;
  duration?: number;    // ms (default 1800)
}

export function CountUp({ value, className, style, duration = 1800 }: Props) {
  const { prefix, num, suffix } = parse(value);
  const hasCommas = value.includes(",");
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || num === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();

          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            setCount(Math.floor(eased * num));
            if (t < 1) requestAnimationFrame(tick);
            else setCount(num);
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [num, duration]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{fmt(count, hasCommas)}{suffix}
    </span>
  );
}
