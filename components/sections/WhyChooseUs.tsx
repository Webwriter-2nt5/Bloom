import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-32 bg-stone/30 text-forest">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
          <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
            <Image
              src="/images/patio_design_1782376081660.jpg"
              alt="Stone patio design"
              fill
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6">Designs Built to Last a Generation</h3>
            <p className="text-lg text-forest/80 mb-8">
              We don't believe in shortcuts. From proper base preparation for our hardscapes to selecting native plants that thrive in our specific climate, everything is built with longevity in mind.
            </p>
            <ul className="flex flex-col gap-4 mb-8">
              {['Premium natural materials sourced locally', 'Meticulous soil preparation and grading', 'Integrated drainage solutions', '5-year craftsmanship warranty on hardscapes'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-moss shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" asChild>
              <Link href="/portfolio">See Our Craftsmanship</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6">Care That Comes With Every Season</h3>
            <p className="text-lg text-forest/80 mb-8">
              A beautiful landscape is an ongoing relationship with nature. Our dedicated maintenance crews ensure your property looks immaculate from the first spring bloom to the final fall cleanup.
            </p>
            <ul className="flex flex-col gap-4 mb-8">
              {['Consistent weekly service schedules', 'Organic and pet-safe fertilization', 'Proactive health monitoring by certified arborists', 'Complete winterization services'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-moss shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" asChild>
              <Link href="/services/seasonal-maintenance">Explore Maintenance Plans</Link>
            </Button>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
            <Image
              src="/images/lawn_care_1782376097660.jpg"
              alt="Immaculate lawn care"
              fill
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
