export type Service = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  image: string;
  startingPrice: string;
  features: string[];
  faqItems: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    id: 'garden-design',
    slug: 'garden-design',
    name: 'Garden Design & Installation',
    tagline: 'Gardens That Tell Your Story',
    description: 'We pull from the surrounding environment to create gardens that feel like they have always been there. From concept to planting, every detail is considered.',
    icon: 'Flower',
    image: '/images/hero_estate_1782375985608.jpg',
    startingPrice: 'From $1,500',
    features: ['Custom design plan', 'Plant sourcing', 'Soil preparation', 'Professional installation'],
    faqItems: [
      { q: 'How long does the design process take?', a: 'Typically 2-4 weeks depending on the complexity of the project.' },
      { q: 'Do you offer a warranty on plants?', a: 'Yes, we offer a 1-year warranty on all trees and shrubs we install, provided our watering guidelines are followed.' },
      { q: 'Can you work with my existing garden?', a: 'Absolutely. We often incorporate mature plants into new designs.' },
      { q: 'Do I get to choose the plants?', a: 'We provide a curated palette based on your preferences, soil, and sunlight conditions for you to approve.' },
      { q: 'What is the best time of year to plant?', a: 'Spring and early fall are generally the best times, though with proper care, we can install year-round.' }
    ]
  },
  {
    id: 'lawn-care',
    slug: 'lawn-care',
    name: 'Lawn Care & Maintenance',
    tagline: 'The Lawn You Deserve, Delivered Weekly',
    description: 'Precision mowing, organic fertilization, and seasonal treatments to keep your property pristine year-round.',
    icon: 'Scissors',
    image: '/images/lawn_care_1782376097660.jpg',
    startingPrice: 'From $80/visit',
    features: ['Weekly mowing & edging', 'Organic weed control', 'Core aeration', 'Overseeding'],
    faqItems: [
      { q: 'Do you require a yearly contract?', a: 'We offer both seasonal and year-round maintenance plans.' },
      { q: 'Are your fertilizers safe for pets?', a: 'We use organic, pet-safe treatments by default.' },
      { q: 'When do you aerate?', a: 'Early fall is the ideal time for core aeration and overseeding in our region.' },
      { q: 'What happens if it rains on my service day?', a: 'We will reschedule your service to the next available dry day, usually within 24-48 hours.' },
      { q: 'Do you bag the clippings?', a: 'We typically mulch clippings to return nutrients to the soil, but can bag upon request.' }
    ]
  },
  {
    id: 'hardscaping',
    slug: 'hardscaping',
    name: 'Hardscaping & Outdoor Living',
    tagline: 'Stone, Steel & Structure — Built to Endure',
    description: 'Patios, retaining walls, fire pits, and walkways built with premium natural stone and craftsmanship.',
    icon: 'Mountain',
    image: '/images/patio_design_1782376081660.jpg',
    startingPrice: 'From $3,500',
    features: ['Natural stone patios', 'Retaining walls', 'Outdoor kitchens', 'Custom fire pits'],
    faqItems: [
      { q: 'Do I need a permit for a new patio?', a: 'We handle all necessary permitting depending on your municipality\'s requirements.' },
      { q: 'What materials do you use?', a: 'We specialize in natural flagstone, bluestone, and premium pavers.' },
      { q: 'How long does a patio installation take?', a: 'Most standard patios are completed within 1-2 weeks.' },
      { q: 'Can you install a fire pit on my existing patio?', a: 'Yes, as long as there is adequate space and distance from structures.' },
      { q: 'Do hardscapes come with a warranty?', a: 'We offer a 5-year craftsmanship warranty on all hardscape installations.' }
    ]
  },
  {
    id: 'irrigation',
    slug: 'irrigation',
    name: 'Irrigation & Water Management',
    tagline: 'Smart Watering. Zero Waste.',
    description: 'EPA WaterSense certified smart irrigation systems that conserve water while keeping your landscape lush.',
    icon: 'Droplets',
    image: '/images/cedar_grove_irrigation_1782376621935.jpg',
    startingPrice: 'From $1,200',
    features: ['Smart controller installation', 'Drip irrigation', 'System winterization', 'Leak detection'],
    faqItems: [
      { q: 'What is a smart controller?', a: 'It adjusts watering based on local weather data, saving water and money.' },
      { q: 'Do you service existing systems?', a: 'Yes, we repair and upgrade systems of all major brands.' },
      { q: 'When should I winterize my system?', a: 'We schedule blowouts from late October through November before the first hard freeze.' },
      { q: 'Is drip irrigation better than sprinklers?', a: 'For garden beds, drip is much more efficient as it delivers water directly to the roots.' },
      { q: 'How often should my system be checked?', a: 'We recommend a spring start-up check and a mid-summer tune-up.' }
    ]
  },
  {
    id: 'tree-services',
    slug: 'tree-services',
    name: 'Tree Care & Arborist Services',
    tagline: 'Protecting the Canopy Above Your Home',
    description: 'ISA Certified Arborists providing structural pruning, safe removals, and holistic tree health care.',
    icon: 'TreePine',
    image: '/images/kessler_tree_restoration_1782376684411.jpg',
    startingPrice: 'From $250',
    features: ['Structural pruning', 'Safe tree removal', 'Stump grinding', 'Health assessments'],
    faqItems: [
      { q: 'Are you insured for large tree removals?', a: 'Yes, we carry comprehensive liability and worker\'s compensation insurance.' },
      { q: 'Do I need a permit to remove a tree?', a: 'Many cities require permits for trees over a certain diameter. We handle the application process.' },
      { q: 'When is the best time to prune trees?', a: 'Late winter is ideal for most deciduous trees, though deadwood can be removed anytime.' },
      { q: 'What is deep root fertilization?', a: 'Injecting nutrients directly into the root zone to improve tree health and vigor.' },
      { q: 'Do you remove the stump as well?', a: 'Stump grinding is offered as an additional service with any removal.' }
    ]
  },
  {
    id: 'seasonal-maintenance',
    slug: 'seasonal-maintenance',
    name: 'Seasonal Landscape Maintenance',
    tagline: 'Every Season, Covered.',
    description: 'Comprehensive cleanups in spring and fall, plus snow management in winter to keep your property safe and beautiful.',
    icon: 'Sun',
    image: '/images/sunfield_seasonal_1782376662936.jpg',
    startingPrice: 'From $400/cleanup',
    features: ['Spring cleanups', 'Fall leaf removal', 'Mulch installation', 'Winterization'],
    faqItems: [
      { q: 'What is included in a spring cleanup?', a: 'Debris removal, bed edging, pruning of dead growth, and preparation for mulch.' },
      { q: 'Do you offer snow removal?', a: 'Yes, for our commercial and premium residential maintenance clients.' },
      { q: 'How thick should mulch be applied?', a: 'We apply a 2-3 inch layer to retain moisture and suppress weeds without smothering roots.' },
      { q: 'Do you cut back perennials in the fall?', a: 'We customize our approach; some are cut back, while others are left for winter interest and pollinators.' },
      { q: 'When do you start fall cleanups?', a: 'Typically in early November after the majority of leaves have fallen.' }
    ]
  }
];
