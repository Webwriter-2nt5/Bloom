'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="relative w-full min-h-[100dvh] pt-24 md:pt-20 bg-cream flex flex-col md:grid md:grid-cols-12 gap-0 overflow-hidden">
      
      {/* Content (Left) */}
      <div className="md:col-span-7 flex flex-col justify-center px-6 md:px-12 py-16 z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="inline-block px-3 py-1 mb-6 border border-moss rounded-full text-[10px] font-mono tracking-widest text-moss uppercase w-max"
          >
            Est. 2009 &bull; Premium Landscaping
          </motion.div>
          
          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
            }}
            className="text-5xl md:text-6xl lg:text-[72px] font-bold leading-[1.1] mb-6 font-serif text-forest"
          >
            We Don&apos;t Just Plant.<br/>
            <span className="text-moss italic">We Create Living Spaces.</span>
          </motion.h1>
          
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
            }}
            className="text-lg text-bark max-w-lg mb-8 leading-relaxed font-medium"
          >
            Premium garden design and estate maintenance for properties that demand excellence. Where nature&apos;s raw beauty meets master craftsmanship.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
            }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <Button variant="default" size="lg" className="w-full sm:w-auto text-base group" asChild>
              <Link href="/quote">
                Start Your Transformation 
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
                </svg>
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base" asChild>
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Graphic (Right) */}
      <div className="md:col-span-5 relative bg-stone hidden md:block border-l border-stone">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(var(--color-moss) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        {/* Framed Graphic */}
        <div className="absolute inset-12 border border-forest flex items-center justify-center">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
             animate={{ opacity: 1, scale: 1, rotate: 3 }}
             transition={{ duration: 1, delay: 0.5, type: 'spring' }}
             className="text-center p-8 bg-cream shadow-xl transform translate-x-4 -translate-y-4"
           >
             <div className="w-48 h-64 bg-moss mb-4 overflow-hidden relative">
               <Image
                 src="/images/hero_estate_1782375985608.jpg"
                 alt="Landscape design"
                 fill
                 referrerPolicy="no-referrer"
                 className="object-cover"
               />
             </div>
             <p className="font-serif italic text-sm text-forest">Westfield Estate, 2024</p>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
