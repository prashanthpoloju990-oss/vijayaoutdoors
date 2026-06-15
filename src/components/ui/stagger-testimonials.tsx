"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "The ultimate sandbox for university builders. We raised our seed round within 3 weeks of listing on MR.HUB.",
    by: "Priya Natarajan, CEO at Loomline",
    imgSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 1,
    testimonial: "Unparalleled access to top-tier developer talent. MR.HUB's Internzz pipeline cut our hiring cycle by 60%.",
    by: "Dan, CTO at SecureNet",
    imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 2,
    testimonial: "I wrote three angel checks in the first week. The student deal-flow here is exceptionally curated.",
    by: "James Holloway, Partner at Northstar",
    imgSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 3,
    testimonial: "The DeepTech residency solved all our prototyping roadblocks. Real hardware support and mentorship.",
    by: "Mei Tanaka, CEO at Northwind",
    imgSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 4,
    testimonial: "MR.HUB stands out in terms of reliability and early-stage network support. Simply unparalleled.",
    by: "Andre, Design Lead at CreativeCo",
    imgSrc: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 5,
    testimonial: "Closing $650k in 14 days sounds like a myth, but MR.HUB's investor matching made it happen.",
    by: "Arjun Mehta, Founder at Pocket Clinic",
    imgSrc: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 6,
    testimonial: "The cloud infrastructure grants alone saved our pre-seed startup over ₹8L this quarter.",
    by: "Sara Iyer, Founder at Crumb Snaps",
    imgSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    tempId: 7,
    testimonial: "Every university in India needs a setup like MR.HUB. It turns ideas into high-growth engines.",
    by: "Daniel Okafor, CEO at Harvest OS",
    imgSrc: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ 
  position, 
  testimonial, 
  handleMove, 
  cardSize 
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border p-8 transition-all duration-500 ease-in-out rounded-2xl select-none",
        isCenter 
          ? "z-10 bg-slate-950 text-white border-brand shadow-[0_20px_50px_rgba(249,115,22,0.15)]" 
          : "z-0 bg-white text-ink border-slate-200 opacity-40 hover:opacity-60"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(40px 0%, calc(100% - 40px) 0%, 100% 40px, 100% 100%, calc(100% - 40px) 100%, 40px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.4) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 0px var(--color-brand)" : "none"
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-brand"
        style={{
          right: -2,
          top: 38,
          width: SQRT_5000,
          height: 1.5
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={`${testimonial.by.split(',')[0]}`}
        className="mb-5 h-14 w-14 bg-muted object-cover rounded-xl"
        style={{
          boxShadow: isCenter ? "3px 3px 0px var(--color-brand)" : "2px 2px 0px rgba(0,0,0,0.1)"
        }}
      />
      <h3 className={cn(
        "text-base sm:text-lg font-bold leading-relaxed",
        isCenter ? "text-white" : "text-ink"
      )}>
        "{testimonial.testimonial}"
      </h3>
      <p className={cn(
        "absolute bottom-8 left-8 right-8 mt-2 text-xs font-semibold uppercase tracking-wider",
        isCenter ? "text-brand" : "text-muted-foreground"
      )}>
        - {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = useCallback((steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  }, [testimonialsList]);

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-slate-50/50"
      style={{ height: 600 }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-3 z-20">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-all cursor-pointer",
            "bg-white border border-border text-ink hover:bg-brand hover:text-white hover:border-brand shadow-sm"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-all cursor-pointer",
            "bg-white border border-border text-ink hover:bg-brand hover:text-white hover:border-brand shadow-sm"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
