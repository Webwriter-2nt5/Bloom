import Link from 'next/link';
import { Button } from '../ui/Button';

export function CtaBanner() {
  return (
    <section className="bg-forest text-cream py-20 md:py-28 relative overflow-hidden border-t border-moss">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-cream">
          Ready to Transform Your Outdoor Space?
        </h2>
        <p className="text-xl md:text-2xl mb-10 text-cream/80 max-w-2xl mx-auto font-medium">
          Schedule a consultation with our design team and let's start planning your next project.
        </p>
        <Button variant="primary" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 group" asChild>
          <Link href="/quote">
            Book a Consultation
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
              <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
            </svg>
          </Link>
        </Button>
      </div>
    </section>
  );
}
