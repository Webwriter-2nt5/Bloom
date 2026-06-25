export type FAQItem = {
  q: string;
  a: string;
  category: 'General' | 'Pricing' | 'Services' | 'Scheduling' | 'Maintenance';
};

export const faqs: FAQItem[] = [
  {
    category: 'General',
    q: 'What areas do you serve?',
    a: 'We serve the greater metro area, covering approximately a 30-mile radius from our headquarters. Visit our Service Areas page for a detailed list.'
  },
  {
    category: 'General',
    q: 'Are you licensed and insured?',
    a: 'Yes, we carry full liability insurance and worker\'s compensation for all our employees. We are also licensed for all the services we provide.'
  },
  {
    category: 'General',
    q: 'Do you offer free estimates?',
    a: 'Yes, we provide free initial consultations and estimates for all new projects and maintenance contracts.'
  },
  {
    category: 'Pricing',
    q: 'How do you structure your pricing?',
    a: 'Maintenance is typically billed monthly on an annualized contract or per visit. Design and hardscape projects are bid at a flat rate based on materials and labor.'
  },
  {
    category: 'Pricing',
    q: 'Do you require a deposit for projects?',
    a: 'For installation projects, we require a 30% deposit to secure your spot on our schedule and order materials. The balance is due upon completion.'
  },
  {
    category: 'Services',
    q: 'Do you design the garden as well as install it?',
    a: 'Yes, we are a full-service design-build firm. Our lead designer will work with you from concept to the final planting.'
  },
  {
    category: 'Services',
    q: 'Do you install artificial turf?',
    a: 'While our focus is on organic, living landscapes, we do install premium artificial turf for specific applications like dog runs or putting greens.'
  },
  {
    category: 'Scheduling',
    q: 'How far in advance should I book a spring project?',
    a: 'Our spring schedule typically fills up by late February. We recommend contacting us in the winter to begin the design process.'
  },
  {
    category: 'Scheduling',
    q: 'What time will your crew arrive for maintenance?',
    a: 'Our crews operate Monday through Friday between 7:30 AM and 5:00 PM. While we try to maintain a consistent weekly schedule, specific arrival times may vary due to weather or routing.'
  },
  {
    category: 'Maintenance',
    q: 'Will the same crew come to my house every week?',
    a: 'We make every effort to send the same dedicated crew to your property so they become familiar with your specific landscape needs.'
  },
  {
    category: 'Maintenance',
    q: 'Do I need to be home for you to perform services?',
    a: 'No, as long as we have access to all necessary areas of the property (unlocked gates, etc.), you do not need to be home.'
  }
];
