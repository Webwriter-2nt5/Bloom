import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/lib/data/blog';
import { Button } from '../ui/Button';

export function BlogPreview() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="bg-cream border-t border-stone py-20 md:py-32 text-forest px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">From Our Garden Journal</h2>
            <p className="text-lg text-bark">
              Expert advice, seasonal tips, and design inspiration straight from our team of landscape professionals.
            </p>
          </div>
          <Button variant="outline" asChild className="shrink-0 text-forest border-forest hover:bg-forest/5">
            <Link href="/blog">Read All Articles &rarr;</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white border border-stone hover:shadow-lg transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-cream/90 backdrop-blur-sm text-forest font-mono text-[10px] uppercase tracking-widest font-bold py-1.5 px-3 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs font-mono text-moss mb-4 uppercase tracking-widest font-bold">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-moss" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-bark mb-6 flex-grow">{post.excerpt}</p>
                <div>
                  <span className="text-xs font-bold text-moss border-b border-moss pb-0.5 inline-block group-hover:text-forest group-hover:border-forest transition-colors">
                    Read Article &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
