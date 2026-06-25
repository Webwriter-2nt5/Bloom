'use client';

import * as React from 'react';
import { faqs } from '@/lib/data/faq';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { ChevronDown, Search } from 'lucide-react';

const categories = ['General', 'Pricing', 'Services', 'Scheduling', 'Maintenance'];

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('General');

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = searchQuery ? true : faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <section className="pt-32 pb-20 md:pt-48 md:pb-24 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Got Questions? We've Got Answers.</h1>
        <div className="max-w-xl mx-auto relative mt-10 text-forest">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-forest/50" />
          <input
            type="text"
            placeholder="Search for answers..."
            className="w-full bg-white rounded-full py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-gold"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream text-forest min-h-[50vh]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12">
          
          {/* Sidebar / Tabs */}
          {!searchQuery && (
            <div className="md:w-64 shrink-0">
              <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:sticky md:top-32 pb-4 md:pb-0 hide-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-colors ${
                      activeCategory === cat ? 'bg-forest text-white' : 'hover:bg-stone/50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Accordion List */}
          <div className="flex-grow space-y-4">
            {searchQuery && filteredFaqs.length > 0 && (
              <h2 className="font-serif text-2xl font-bold mb-6">Search Results</h2>
            )}
            {searchQuery && filteredFaqs.length === 0 && (
              <div className="text-center py-12 text-forest/60">
                No questions found matching "{searchQuery}". Please try another term or contact us.
              </div>
            )}
            
            {filteredFaqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-xl shadow-sm border border-stone/50 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-6 font-medium cursor-pointer list-none text-lg">
                  {faq.q}
                  <span className="transition group-open:rotate-180 shrink-0 ml-4">
                    <ChevronDown className="w-5 h-5 text-moss" />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-forest/70 border-t border-stone/20 pt-4 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
