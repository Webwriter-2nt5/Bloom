import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data/blog';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Facebook, Twitter, Link as LinkIcon } from 'lucide-react';

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Simulate MDX content with generic paragraphs since we are using static data array
  const dummyContent = `
## Introduction

${post.excerpt}

Gardening is an ongoing conversation with nature. When we approach our outdoor spaces with respect for the local ecosystem, we create environments that are not only more beautiful but also more resilient. 

## The Core Principles

1. **Soil First**: The foundation of any great garden is healthy soil.
2. **Right Plant, Right Place**: Selecting species adapted to your specific microclimate.
3. **Consistent Care**: Routine maintenance prevents larger issues down the road.

Whether you're starting from scratch or rehabilitating an older landscape, these principles apply universally.

## Practical Steps

*   Assess your current sun and moisture conditions.
*   Test your soil pH and composition.
*   Design for all four seasons, not just spring.

> "A society grows great when old men plant trees whose shade they know they shall never sit in." - Greek Proverb

By investing in our landscapes today, we are setting the stage for future generations to enjoy the natural beauty we've cultivated.
  `;

  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-cream text-forest border-b border-stone text-center px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block bg-gold/20 text-forest font-mono text-xs uppercase tracking-wider font-semibold py-1.5 px-3 rounded-full mb-6">
            {post.category}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm font-mono text-forest/60 uppercase tracking-wide mb-8">
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-stone" />
            <span>{post.readTime}</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-bold">
              {post.author.charAt(0)}
            </div>
            <div className="text-left">
              <div className="font-medium">{post.author}</div>
              <div className="text-xs text-forest/60">Terra & Bloom</div>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-[40vh] md:h-[60vh] relative">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      <section className="py-16 md:py-24 bg-cream text-forest">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12">
          
          {/* Social Share sidebar */}
          <div className="md:w-16 flex md:flex-col gap-4 items-center md:sticky md:top-32 h-max">
            <button className="w-10 h-10 rounded-full bg-white border border-stone flex items-center justify-center text-forest hover:text-gold hover:border-gold transition-colors">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white border border-stone flex items-center justify-center text-forest hover:text-gold hover:border-gold transition-colors">
              <Facebook className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white border border-stone flex items-center justify-center text-forest hover:text-gold hover:border-gold transition-colors">
              <LinkIcon className="w-4 h-4" />
            </button>
          </div>

          <article className="prose prose-lg prose-forest prose-headings:font-serif prose-a:text-moss hover:prose-a:text-gold max-w-none flex-grow">
            <div dangerouslySetInnerHTML={{ __html: dummyContent.replace(/\n\n/g, '<br/><br/>').replace(/## (.*)/g, '<h2>$1</h2>').replace(/\* (.*)/g, '<li>$1</li>') }} />
          </article>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
