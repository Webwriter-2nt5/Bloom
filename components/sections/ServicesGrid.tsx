import Link from 'next/link';
import { getIcon } from '../ui/Icon';
import { services } from '@/lib/data/services';
import { Button } from '../ui/Button';

export function ServicesGrid() {
  return (
    <section className="bg-white border-t border-stone py-20 md:py-32 px-6 lg:px-12 text-forest">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">What We Do Best</h2>
          <p className="text-lg text-bark">
            From visionary landscape architecture to meticulous weekly maintenance, our comprehensive services ensure your outdoor spaces thrive in every season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service) => (
            <Link 
              href={`/services/${service.slug}`} 
              key={service.id}
              className="group cursor-pointer flex flex-col"
            >
              <div className="text-gold mb-4 group-hover:scale-110 origin-left transition-transform duration-300">
                {getIcon(service.icon, { className: "w-8 h-8", strokeWidth: 1.5 })}
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">{service.name}</h3>
              <p className="text-sm text-bark line-clamp-2 mb-4 flex-grow">
                {service.description}
              </p>
              <div>
                <span className="text-xs font-bold text-moss border-b border-moss pb-0.5 inline-block group-hover:text-forest group-hover:border-forest transition-colors">
                  Learn More &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
