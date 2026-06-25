import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { portfolio } from '@/lib/data/portfolio';
import { Button } from '@/components/ui/Button';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';

export function generateStaticParams() {
  return portfolio.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = portfolio.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = portfolio.findIndex((p) => p.id === project.id);
  const nextProject = portfolio[(currentIndex + 1) % portfolio.length];

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            className="object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-block bg-gold text-forest font-mono text-xs uppercase tracking-wider font-semibold py-1.5 px-3 rounded-full mb-6">
            {project.category}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold mb-6 drop-shadow-md">{project.title}</h1>
          <div className="flex flex-wrap justify-center gap-6 text-stone font-medium mt-8 border-t border-white/20 pt-8">
            <div><span className="text-white/60 uppercase text-xs block mb-1">Location</span>{project.location}</div>
            <div><span className="text-white/60 uppercase text-xs block mb-1">Year</span>{project.year}</div>
            <div><span className="text-white/60 uppercase text-xs block mb-1">Duration</span>{project.duration}</div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream text-forest">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-3xl font-bold mb-6 text-center">Project Overview</h2>
          <p className="text-lg md:text-xl text-forest/80 leading-relaxed text-center mb-16">
            {project.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
            {project.stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-xl text-center border border-stone/50 shadow-sm">
                <div className="font-serif text-2xl font-bold text-moss mb-1">{stat.value}</div>
                <div className="text-xs font-mono uppercase text-forest/60 tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {project.beforeImage && project.afterImage && (
        <section className="py-10 bg-cream px-6 lg:px-12 max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl font-bold mb-8 text-center text-forest">The Transformation</h2>
          <BeforeAfterSlider beforeImage={project.beforeImage} afterImage={project.afterImage} />
        </section>
      )}

      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {project.gallery.map((img, i) => (
              <div key={i} className="break-inside-avoid relative rounded-xl overflow-hidden group">
                <Image
                  src={img}
                  alt={`Gallery image ${i + 1}`}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-forest text-center text-cream border-t border-white/10">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-gold font-mono text-xs uppercase tracking-widest mb-4">Next Project</div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8 hover:text-gold transition-colors">
            <Link href={`/portfolio/${nextProject.slug}`}>{nextProject.title}</Link>
          </h2>
          <Button variant="outline" className="text-white border-white hover:bg-white hover:text-forest" asChild>
            <Link href="/portfolio">Back to Portfolio</Link>
          </Button>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
