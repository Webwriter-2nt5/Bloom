import Link from 'next/link';
import Image from 'next/image';
import { portfolio } from '@/lib/data/portfolio';
import { Button } from '../ui/Button';

export function FeaturedPortfolio() {
  const featured = portfolio.slice(0, 3); // Grab first 3

  return (
    <section className="bg-cream border-t border-stone py-20 md:py-32 text-forest px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Selected Works</h2>
            <p className="text-lg text-bark">
              A curated selection of our finest landscape design and construction projects.
            </p>
          </div>
          <Button variant="outline" asChild className="shrink-0 text-forest border-forest hover:bg-forest/5">
            <Link href="/portfolio">View All Projects &rarr;</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-auto lg:h-[600px]">
          {/* Large Left Image */}
          <Link href={`/portfolio/${featured[0].slug}`} className="lg:col-span-7 relative group h-[400px] lg:h-full block rounded-2xl overflow-hidden">
            <Image
              src={featured[0].heroImage}
              alt={featured[0].title}
              fill
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-300" />
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-forest/90 to-transparent">
              <div className="text-gold font-mono text-[10px] uppercase tracking-widest mb-2 font-bold">
                {featured[0].category}
              </div>
              <h3 className="text-cream font-serif text-2xl md:text-3xl font-bold">{featured[0].title}</h3>
            </div>
          </Link>

          {/* Right Stacked Images */}
          <div className="lg:col-span-5 grid grid-rows-2 gap-6 lg:gap-8 h-[600px] lg:h-full">
            {featured.slice(1).map((project) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`} className="relative group block h-full rounded-2xl overflow-hidden">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-forest/90 to-transparent">
                  <div className="text-gold font-mono text-[10px] uppercase tracking-widest mb-2 font-bold">
                    {project.category}
                  </div>
                  <h3 className="text-cream font-serif text-xl font-bold">{project.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
