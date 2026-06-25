'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { portfolio } from '@/lib/data/portfolio';
import { motion, AnimatePresence } from 'motion/react';
import { CtaBanner } from '@/components/sections/CtaBanner';

const categories = ['All', 'Residential', 'Commercial', 'Gardens', 'Hardscaping', 'Irrigation', 'Tree Services', 'Before & After'];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? portfolio 
    : portfolio.filter(p => p.category === activeCategory);

  return (
    <>
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Our Portfolio</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          Explore a selection of our recent landscape transformations, from intimate urban courtyards to sprawling residential estates.
        </p>
      </section>

      <section className="py-12 bg-cream sticky top-[72px] z-30 border-b border-stone shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap justify-center gap-2 md:gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-forest text-white' 
                  : 'bg-white text-forest border border-stone hover:border-moss'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-8 space-y-6 lg:space-y-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid relative rounded-2xl overflow-hidden group block cursor-pointer"
                >
                  <Link href={`/portfolio/${project.slug}`}>
                    <div className="relative">
                       <Image
                        src={project.heroImage}
                        alt={project.title}
                        width={800}
                        height={project.category === 'Hardscaping' ? 600 : 800} // slight variation for masonry feel
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="text-gold font-mono text-xs uppercase tracking-wider mb-2 font-semibold">
                          {project.category} &middot; {project.location}
                        </div>
                        <h3 className="text-white font-serif text-xl font-bold">{project.title}</h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {filteredProjects.length === 0 && (
            <div className="text-center text-forest/60 py-20">
              No projects found in this category.
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
