import { CtaBanner } from '@/components/sections/CtaBanner';
import { cities } from '@/lib/data/areas';
import { MapPin } from 'lucide-react';

export default function ServiceAreasPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">We Serve the Greater Metro Area</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          From urban courtyards to sprawling suburban estates, our crews are mobilized across the region daily.
        </p>
      </section>

      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="rounded-2xl overflow-hidden shadow-lg border border-stone mb-16 h-[500px] w-full relative bg-stone/20 flex items-center justify-center">
            {/* Embedded map placeholder since leaflet takes setup */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1684860471923!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <div key={city.name} className="bg-white p-6 rounded-xl border border-stone shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-forest/5 text-moss rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">{city.name}</h3>
                </div>
                <div className="text-sm font-mono uppercase tracking-wider text-forest/60 mb-1">
                  Travel Time: <span className="text-forest font-medium">{city.travelTime}</span>
                </div>
                <div className="text-sm font-mono uppercase tracking-wider text-forest/60">
                  Projects: <span className="text-forest font-medium">{city.projects}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-stone/30 p-8 rounded-2xl text-center max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl font-bold mb-4">Don't see your city?</h3>
            <p className="text-forest/80">
              We frequently take on specialty projects slightly outside our standard service area. Contact us to discuss your project and location.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
