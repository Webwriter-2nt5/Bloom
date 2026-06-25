'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { services } from '@/lib/data/services';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Team', href: '/team' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cream text-forest border-b border-stone',
          isScrolled ? 'py-3 shadow-sm' : 'py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50">
            <Leaf className="w-6 h-6 text-gold" />
            <span className="font-serif text-xl tracking-wide font-bold">terra&bloom</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link href="/" className={cn("hover:text-gold transition-colors", pathname === '/' && 'text-gold')}>Home</Link>
              <Link href="/about" className={cn("hover:text-gold transition-colors", pathname === '/about' && 'text-gold')}>About</Link>
              
              {/* Services Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <button className={cn("flex items-center gap-1 hover:text-gold transition-colors", pathname.startsWith('/services') && 'text-gold')}>
                  Services <ChevronDown className="w-4 h-4" />
                </button>
                
                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    >
                      <div className="bg-white text-forest shadow-xl rounded-xl p-4 w-[600px] grid grid-cols-2 gap-4">
                        {services.map((service) => (
                          <Link 
                            key={service.slug} 
                            href={`/services/${service.slug}`}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-cream transition-colors group/item"
                          >
                            <div className="bg-cream group-hover/item:bg-gold/20 p-2 rounded-md transition-colors">
                              <Leaf className="w-5 h-5 text-moss group-hover/item:text-forest" />
                            </div>
                            <div>
                              <div className="font-bold text-sm mb-1">{service.name}</div>
                              <div className="text-xs text-bark/70 line-clamp-1">{service.tagline}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/portfolio" className={cn("hover:text-gold transition-colors", pathname === '/portfolio' && 'text-gold')}>Portfolio</Link>
              <Link href="/blog" className={cn("hover:text-gold transition-colors", pathname === '/blog' && 'text-gold')}>Blog</Link>
              <Link href="/team" className={cn("hover:text-gold transition-colors", pathname === '/team' && 'text-gold')}>Team</Link>
            </div>

            <div className="flex items-center gap-4">
              <a href="tel:5550123456" className="flex items-center gap-2 text-sm font-medium hover:text-gold transition-colors">
                <Phone className="w-4 h-4" />
                (555) 012-3456
              </a>
              <Button variant="primary" asChild>
                <Link href="/quote">Get a Quote</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 p-2 text-forest"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-forest text-white pt-24 px-6 pb-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-lg">
              <Link href="/" className="font-medium hover:text-gold border-b border-white/10 pb-4">Home</Link>
              <Link href="/about" className="font-medium hover:text-gold border-b border-white/10 pb-4">About</Link>
              
              <div className="border-b border-white/10 pb-4">
                <div className="font-medium mb-4 text-white/50 text-sm uppercase tracking-wider">Services</div>
                <div className="flex flex-col gap-4 pl-4 border-l border-white/20">
                  {services.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="hover:text-gold text-base">
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/portfolio" className="font-medium hover:text-gold border-b border-white/10 pb-4">Portfolio</Link>
              <Link href="/blog" className="font-medium hover:text-gold border-b border-white/10 pb-4">Blog</Link>
              <Link href="/team" className="font-medium hover:text-gold border-b border-white/10 pb-4">Team</Link>
            </div>

            <div className="mt-12 flex flex-col gap-6">
              <a href="tel:5550123456" className="flex items-center gap-2 font-medium hover:text-gold">
                <Phone className="w-5 h-5" />
                (555) 012-3456
              </a>
              <Button variant="primary" size="lg" className="w-full" asChild>
                <Link href="/quote">Get a Free Quote</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
