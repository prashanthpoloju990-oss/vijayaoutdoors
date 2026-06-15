/**
 * ScrollProgressBar — thin brand-color line at viewport top tracking scroll %.
 * TO REMOVE: delete this file + remove <ScrollProgressBar /> from __root.tsx
 */
import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? (scrollTop / docH) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-[2px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-brand transition-none will-change-transform origin-left"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
