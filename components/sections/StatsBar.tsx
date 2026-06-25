'use client';

import * as React from 'react';
import { motion, useInView } from 'motion/react';

function Counter({ from, to, duration = 2, suffix = '' }: { from: number; to: number; duration?: number; suffix?: string }) {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  React.useEffect(() => {
    if (!inView) return;

    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // ease out expo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * (to - from) + from);
      
      if (nodeRef.current) {
        // Special case for ratings
        if (to % 1 !== 0) {
           nodeRef.current.textContent = (easeProgress * (to - from) + from).toFixed(1) + suffix;
        } else {
           nodeRef.current.textContent = currentVal.toLocaleString() + suffix;
        }
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration, suffix]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

export function StatsBar() {
  return (
    <section className="h-auto py-8 md:py-0 md:h-24 bg-forest flex flex-col md:flex-row items-center justify-around px-6 md:px-12 border-t border-moss gap-8 md:gap-0 relative z-20">
      <div className="text-center">
        <div className="text-gold text-2xl md:text-3xl font-bold font-serif mb-1">
          <Counter from={0} to={1200} suffix="+" />
        </div>
        <div className="text-sage text-[10px] uppercase tracking-widest font-mono">Projects Done</div>
      </div>
      
      <div className="hidden md:block h-8 w-px bg-moss"></div>
      
      <div className="text-center">
        <div className="text-gold text-2xl md:text-3xl font-bold font-serif mb-1">
          <Counter from={0} to={15} suffix=" Years" />
        </div>
        <div className="text-sage text-[10px] uppercase tracking-widest font-mono">Experience</div>
      </div>

      <div className="hidden md:block h-8 w-px bg-moss"></div>

      <div className="text-center">
        <div className="text-gold text-2xl md:text-3xl font-bold font-serif mb-1">
          <Counter from={0} to={98} suffix="%" />
        </div>
        <div className="text-sage text-[10px] uppercase tracking-widest font-mono">Satisfied</div>
      </div>

      <div className="hidden md:block h-8 w-px bg-moss"></div>

      <div className="text-center">
        <div className="text-gold text-2xl md:text-3xl font-bold font-serif mb-1">
          <Counter from={0} to={4.9} suffix=" &#9733;" />
        </div>
        <div className="text-sage text-[10px] uppercase tracking-widest font-mono">Google Rating</div>
      </div>
    </section>
  );
}
