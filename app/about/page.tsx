import Image from 'next/image';
import { team } from '@/lib/data/team';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kessler_tree_restoration_1782376684411.jpg"
            alt="Terra & Bloom Team"
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div className="font-mono text-sm tracking-widest uppercase mb-4 text-gold">Our Story</div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">A Passion Rooted in the Earth</h1>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-lg">
            <Image
              src="/images/founders_1782376068533.jpg"
              alt="Founders Marcus & Elena Vreeland"
              fill
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Founded on Craft & Care</h2>
            <div className="prose prose-lg prose-forest text-forest/80 space-y-6">
              <p>
                Terra & Bloom began in 2009 with a simple belief: outdoor spaces shouldn't just be viewed; they should be lived in. When Elena and I started this company out of the back of a single truck, we wanted to bring a level of architectural rigor and horticultural expertise that was missing in residential landscaping.
              </p>
              <p>
                Over the last 15 years, we've grown from a two-person operation to a full-service design, build, and maintenance firm. But our core ethos hasn't changed. We still hand-select our stones. We still source native, resilient plant varieties. And we still treat every garden as if it were our own.
              </p>
              <p className="font-serif italic text-2xl text-moss">
                "Our best work is the work that grows more beautiful long after we've left the site."
              </p>
              <p className="font-medium">— Marcus Vreeland, Co-Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-32 bg-stone/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest mb-4">Our Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 text-moss text-2xl">🌿</div>
              <h3 className="font-serif text-xl font-bold mb-4">Sustainable First</h3>
              <p className="text-forest/70">We prioritize native species, organic soil amendments, and water-wise irrigation to create landscapes that support local ecosystems.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 text-moss text-2xl">📐</div>
              <h3 className="font-serif text-xl font-bold mb-4">Detail-Obsessed</h3>
              <p className="text-forest/70">From the precise cut of a bluestone paver to the exact depth of a planting hole, we believe that true luxury lies in the details.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-6 text-moss text-2xl">🤝</div>
              <h3 className="font-serif text-xl font-bold mb-4">Community Rooted</h3>
              <p className="text-forest/70">We invest in our employees with ongoing education and living wages, ensuring that the people building your garden are true craftsmen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Meet the Experts</h2>
          <p className="text-lg text-forest/80 mb-12 max-w-2xl mx-auto">
            A beautiful garden is the result of many specialized hands working together.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 text-left">
            {team.slice(0, 4).map((member) => (
              <div key={member.id} className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4">
                  <Image src={member.photo} alt={member.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                <div className="text-moss font-medium mb-2">{member.role}</div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="lg" asChild>
            <Link href="/team">Meet the Full Team</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
