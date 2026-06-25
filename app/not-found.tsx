import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 bg-cream text-forest pt-20">
      {/* Botanical SVG */}
      <div className="w-48 h-48 mb-8 text-moss/30">
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M12 22C12 22 4 16 4 10C4 4 12 2 12 2C12 2 20 4 20 10C20 16 12 22 12 22Z" />
          <path d="M12 22C12 22 8 16 8 10C8 6 12 4 12 4C12 4 16 6 16 10C16 16 12 22 12 22Z" fill="white" opacity="0.5"/>
        </svg>
      </div>
      
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">This page got a little overgrown.</h1>
      <p className="text-xl text-forest/70 mb-10 max-w-md">
        It seems this corner of the garden is missing. Let's get you back on track.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/services">Browse Services</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/contact">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
}
