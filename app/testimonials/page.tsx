import Image from 'next/image';
import { testimonials } from '@/lib/data/testimonials';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Star } from 'lucide-react';

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream text-center px-6">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
          </div>
          <span className="text-sm font-medium">4.9 / 5 from 300+ verified reviews</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Words From Our Clients</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          The true measure of our work is the satisfaction of the homeowners and businesses we serve.
        </p>
      </section>

      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {testimonials.map((test) => (
              <div key={test.id} className="break-inside-avoid bg-white p-8 rounded-2xl shadow-sm border border-stone/30">
                <div className="flex text-gold mb-6">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-serif text-lg leading-relaxed mb-6">"{test.quote}"</p>
                <div className="flex items-center gap-4">
                  {test.photo ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden relative bg-stone/20">
                      <Image src={test.photo} alt={test.author} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-moss/10 text-moss flex items-center justify-center font-bold">
                      {test.author.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-bold">{test.author}</div>
                    <div className="text-xs text-forest/60 font-mono uppercase tracking-wider">{test.location} &middot; {test.source}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
