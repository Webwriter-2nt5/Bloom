import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/lib/data/blog';
import { CtaBanner } from '@/components/sections/CtaBanner';

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">The Terra & Bloom Garden Journal</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          Expert advice, seasonal tips, and design inspiration straight from our team of landscape professionals.
        </p>
      </section>

      <section className="py-16 md:py-24 bg-cream text-forest min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-cream/90 backdrop-blur-sm text-forest font-mono text-xs uppercase tracking-wider font-semibold py-1.5 px-3 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-sm font-mono text-stone mb-4 uppercase tracking-wide">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-stone" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                  <p className="text-forest/70 mb-6 flex-grow">{post.excerpt}</p>
                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-stone/30">
                    <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center text-xs font-bold">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{post.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
