import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/lib/data/services';
import { Button } from '@/components/ui/Button';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { CheckCircle2, ChevronDown } from 'lucide-react';

export function generateStaticParams() {
  return services.map((service) => ({
    service: service.slug,
  }));
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.service);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={service.image}
            alt={service.name}
            fill
            priority
            className="object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <div className="font-mono text-sm tracking-widest uppercase mb-4 text-gold">{service.name}</div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-md">{service.tagline}</h1>
          <p className="text-xl md:text-2xl text-stone max-w-2xl mx-auto">
            {service.description}
          </p>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8">What's Included</h2>
            <ul className="space-y-6 mb-12">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-stone/50">
                  <CheckCircle2 className="w-6 h-6 text-moss shrink-0 mt-0.5" />
                  <span className="font-medium text-lg">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="bg-stone/30 p-8 rounded-2xl">
              <h3 className="font-serif text-xl font-bold mb-2">Pricing Information</h3>
              <p className="text-forest/80 mb-4">Every property is unique, but here is a starting point for this service.</p>
              <div className="text-3xl font-serif text-gold font-bold">{service.startingPrice}</div>
              <p className="text-sm text-forest/60 mt-2">*Final pricing depends on scope, materials, and property size.</p>
            </div>
          </div>

          <div>
             <h2 className="font-serif text-3xl font-bold mb-8">Frequently Asked Questions</h2>
             <div className="space-y-4">
                {service.faqItems.map((faq, i) => (
                  <details key={i} className="group bg-white rounded-xl shadow-sm border border-stone/50 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between p-6 font-medium cursor-pointer list-none">
                      {faq.q}
                      <span className="transition group-open:rotate-180">
                        <ChevronDown className="w-5 h-5 text-moss" />
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-forest/70 border-t border-stone/20 pt-4">
                      {faq.a}
                    </div>
                  </details>
                ))}
             </div>
          </div>

        </div>
      </section>

      <CtaBanner />
    </>
  );
}
