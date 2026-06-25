export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  content?: string;
  author: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'native-plants-thrive',
    title: '10 Native Plants That Thrive in Region Gardens',
    category: 'Garden Tips',
    excerpt: 'Discover the most resilient and beautiful native species that will bring color to your yard while requiring a fraction of the water and maintenance.',
    date: 'March 15, 2025',
    readTime: '6 min read',
    image: '/images/hero_estate_1782375985608.jpg',
    author: 'Marcus Vreeland'
  },
  {
    slug: 'prepare-lawn-winter',
    title: 'How to Prepare Your Lawn for Winter: The Complete Checklist',
    category: 'Seasonal',
    excerpt: 'Don\'t let the first frost catch you off guard. Follow our step-by-step guide to winterizing your lawn for a lush, green return next spring.',
    date: 'October 2, 2024',
    readTime: '8 min read',
    image: '/images/riverside_commercial_1782376645512.jpg',
    author: 'Priya Nair'
  },
  {
    slug: 'what-is-hardscaping',
    title: 'What Is Hardscaping? (And Why Your Yard Needs It)',
    category: 'Design Ideas',
    excerpt: 'Explore how incorporating stone, concrete, and wood structures can dramatically increase the usability and value of your outdoor living spaces.',
    date: 'August 18, 2024',
    readTime: '5 min read',
    image: '/images/historic_estate_1782376015427.jpg',
    author: 'Tom Hargrove'
  },
  {
    slug: 'landscape-design-cost',
    title: 'How Much Does Landscape Design Cost in 2025?',
    category: 'How-To',
    excerpt: 'A transparent breakdown of what you can expect to invest when hiring a professional firm for your next outdoor project.',
    date: 'January 10, 2025',
    readTime: '7 min read',
    image: '/images/maple_lane_makeover_1782376602581.jpg',
    author: 'Elena Vreeland'
  },
  {
    slug: 'weed-free-garden',
    title: 'The Secret to a Weed-Free Garden Without Chemicals',
    category: 'Garden Tips',
    excerpt: 'Learn our organic, professional strategies for suppressing weeds naturally, keeping your soil healthy and your family safe.',
    date: 'April 5, 2024',
    readTime: '6 min read',
    image: '/images/lawn_care_1782376097660.jpg',
    author: 'Daniel Park'
  },
  {
    slug: 'spring-makeover-westfield',
    title: 'Spring Garden Makeover: Before & After the Westfield Project',
    category: 'Design Ideas',
    excerpt: 'Step behind the scenes as we walk through the design decisions and challenges of our latest residential estate transformation.',
    date: 'May 22, 2024',
    readTime: '10 min read',
    image: '/images/patio_design_1782376081660.jpg',
    author: 'Marcus Vreeland'
  }
];
