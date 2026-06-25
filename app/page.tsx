import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { SectionDivider } from '@/components/layout/SectionDivider';
import { FeaturedPortfolio } from '@/components/sections/FeaturedPortfolio';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { TestimonialsCarousel } from '@/components/sections/TestimonialsCarousel';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { CtaBanner } from '@/components/sections/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <SectionDivider className="text-cream bg-stone/30" />
      <FeaturedPortfolio />
      <SectionDivider flip className="text-cream bg-stone/30" />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}
