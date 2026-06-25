import Link from 'next/link';
import { Leaf, Instagram, Facebook, PinIcon, Twitter } from 'lucide-react';
import { services } from '@/lib/data/services';

export function Footer() {
  return (
    <footer className="bg-bark text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-gold" />
              <span className="font-serif text-2xl tracking-wide font-bold text-white">terra&bloom</span>
            </Link>
            <p className="text-cream/80 text-sm leading-relaxed max-w-xs">
              Where Nature Meets Craft. Premium landscaping design and maintenance for homes and estates in the greater metro area.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                <PinIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-sm text-cream/80">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-gold transition-colors">Portfolio</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Garden Journal</Link></li>
              <li><Link href="/team" className="hover:text-gold transition-colors">Our Team</Link></li>
              <li><Link href="/testimonials" className="hover:text-gold transition-colors">Testimonials</Link></li>
              <li><Link href="/service-areas" className="hover:text-gold transition-colors">Service Areas</Link></li>
              <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6">Services</h3>
            <ul className="flex flex-col gap-3 text-sm text-cream/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-gold transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-sm text-cream/80">
              <li>
                <div className="font-medium text-white mb-1">Office</div>
                123 Botanical Way<br />
                Suite 200<br />
                Garden City, NY 11530
              </li>
              <li>
                <div className="font-medium text-white mb-1">Phone</div>
                <a href="tel:5550123456" className="hover:text-gold transition-colors">(555) 012-3456</a>
              </li>
              <li>
                <div className="font-medium text-white mb-1">Email</div>
                <a href="mailto:hello@terraandbloom.com" className="hover:text-gold transition-colors">hello@terraandbloom.com</a>
              </li>
              <li>
                <div className="font-medium text-white mb-1">Hours</div>
                Mon - Fri: 8:00 AM - 5:00 PM<br />
                Sat - Sun: Closed
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-widest uppercase text-cream/60">
          <p>&copy; {new Date().getFullYear()} Terra & Bloom Landscapes LLC.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <span className="hover:text-white transition-colors">Lic. #90210-A</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
