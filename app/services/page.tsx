import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/lib/data/services';
import { getIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { CtaBanner } from '@/components/sections/CtaBanner';

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Expertise in Every Season</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          From the initial architectural concept to weekly horticultural care, our comprehensive services are designed to elevate your outdoor living experience.
        </p>
      </section>

      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => (
            <div key={service.id} className="group relative rounded-2xl overflow-hidden bg-forest text-white h-[450px] md:h-[500px] flex flex-col justify-end p-8 lg:p-10 shadow-lg">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover opacity-50 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/80 to-transparent z-10" />
              
              <div className="relative z-20">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 text-gold group-hover:bg-gold group-hover:text-forest transition-colors duration-300">
                  {getIcon(service.icon, { className: "w-6 h-6" })}
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">{service.name}</h2>
                <p className="text-white/80 mb-6 line-clamp-2">
                  {service.description}
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="font-mono text-sm tracking-wider uppercase text-gold">
                    {service.startingPrice}
                  </span>
                  <Button variant="white" asChild>
                    <Link href={`/services/${service.slug}`}>Explore Service &rarr;</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
