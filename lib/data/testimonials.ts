export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  location: string;
  service: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  source: 'Google' | 'Houzz' | 'Direct';
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Terra & Bloom completely transformed our overgrown backyard into a serene oasis. The attention to detail during the stonework installation was incredible.',
    author: 'Sarah Jenkins',
    location: 'Westfield',
    service: 'Hardscaping & Design',
    rating: 5,
    date: 'Oct 2023',
    source: 'Google',
    photo: '/images/team_elena_1782377582029.jpg'
  },
  {
    id: '2',
    quote: 'We\'ve used their weekly maintenance service for three years now. The crew is always on time, professional, and leaves our property looking immaculate.',
    author: 'David Chen',
    location: 'Oak Ridge',
    service: 'Lawn Care',
    rating: 5,
    date: 'Sep 2023',
    source: 'Google'
  },
  {
    id: '3',
    quote: 'Daniel, the arborist, saved our mature oak tree when others said it needed to be removed. Highly knowledgeable and trustworthy.',
    author: 'Emily Thorne',
    location: 'Maple Lane',
    service: 'Tree Services',
    rating: 5,
    date: 'Aug 2023',
    source: 'Houzz'
  },
  {
    id: '4',
    quote: 'The new smart irrigation system they installed cut our water bill in half while keeping the garden greener than ever.',
    author: 'Robert Gomez',
    location: 'Cedar Grove',
    service: 'Irrigation',
    rating: 5,
    date: 'Jul 2023',
    source: 'Direct'
  },
  {
    id: '5',
    quote: 'From the initial design consultation to the final planting day, Marcus and Elena were a joy to work with. They truly listened to our vision.',
    author: 'The Peterson Family',
    location: 'Riverside',
    service: 'Garden Design',
    rating: 5,
    date: 'Jun 2023',
    source: 'Google'
  },
  {
    id: '6',
    quote: 'We host many events at our corporate campus, and Terra & Bloom ensures the grounds are always picture-perfect.',
    author: 'Midwest Financial',
    location: 'Downtown Metro',
    service: 'Commercial Maintenance',
    rating: 5,
    date: 'May 2023',
    source: 'Houzz'
  },
  {
    id: '7',
    quote: 'Their seasonal cleanups are thorough and fast. They clear every leaf in the fall and have our beds ready for planting early every spring.',
    author: 'Linda Miller',
    location: 'Sunfield Heights',
    service: 'Seasonal Maintenance',
    rating: 5,
    date: 'Apr 2023',
    source: 'Google'
  },
  {
    id: '8',
    quote: 'The patio they built us is the highlight of our home. We spend every evening out there now. Exceptional craftsmanship.',
    author: 'James Wilson',
    location: 'Kessler Park',
    service: 'Hardscaping',
    rating: 5,
    date: 'Mar 2023',
    source: 'Direct'
  }
];
