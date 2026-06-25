export type Project = {
  id: string;
  slug: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Gardens' | 'Hardscaping' | 'Before & After' | 'Irrigation' | 'Tree Services';
  location: string;
  year: number;
  duration: string;
  heroImage: string;
  beforeImage?: string;
  afterImage?: string;
  gallery: string[];
  description: string;
  stats: { label: string; value: string }[];
  tags: string[];
};

export const portfolio: Project[] = [
  {
    id: '1',
    slug: 'westfield-estate',
    title: 'Westfield Estate Garden Redesign',
    category: 'Residential',
    location: 'Westfield',
    year: 2023,
    duration: '6 Weeks',
    heroImage: '/images/historic_estate_1782376015427.jpg',
    gallery: [
      '/images/historic_estate_1782376015427.jpg',
      '/images/lawn_care_1782376097660.jpg',
      '/images/patio_design_1782376081660.jpg',
      '/images/modern_minimalist_1782376002743.jpg'
    ],
    description: 'We completely reimagined the landscape of this historic Westfield property, creating a series of distinct garden rooms that blend seamlessly with the architecture.',
    stats: [
      { label: 'Area Transformed', value: '1.2 Acres' },
      { label: 'Plants Installed', value: '450+' },
      { label: 'Stone Used', value: '12 Tons' }
    ],
    tags: ['Garden Design', 'Stone Patios', 'Native Plants']
  },
  {
    id: '2',
    slug: 'harbour-terrace',
    title: 'Harbour Terrace Rooftop Garden',
    category: 'Commercial',
    location: 'Downtown Metro',
    year: 2024,
    duration: '4 Weeks',
    heroImage: '/images/modern_minimalist_1782376002743.jpg',
    gallery: [
      '/images/modern_minimalist_1782376002743.jpg',
      '/images/lawn_care_1782376097660.jpg'
    ],
    description: 'An urban oasis atop a commercial building, providing an inviting outdoor workspace and event venue for tenants.',
    stats: [
      { label: 'Area Transformed', value: '3,500 Sq Ft' },
      { label: 'Elevation', value: '14 Stories' },
      { label: 'Irrigation Zones', value: '6' }
    ],
    tags: ['Urban Design', 'Container Gardening', 'Smart Irrigation']
  },
  {
    id: '3',
    slug: 'oak-ridge-courtyard',
    title: 'Oak Ridge Courtyard Hardscape',
    category: 'Hardscaping',
    location: 'Oak Ridge',
    year: 2022,
    duration: '3 Weeks',
    heroImage: '/images/oak_ridge_courtyard_1782376584207.jpg',
    gallery: [
      '/images/oak_ridge_courtyard_1782376584207.jpg',
      '/images/patio_design_1782376081660.jpg'
    ],
    description: 'A striking transformation of an underutilized side yard into a multi-level bluestone courtyard with a custom fire feature.',
    stats: [
      { label: 'Area Transformed', value: '800 Sq Ft' },
      { label: 'Materials', value: 'Bluestone & Corten' },
      { label: 'Project Duration', value: '3 Weeks' }
    ],
    tags: ['Bluestone', 'Fire Feature', 'Outdoor Living']
  },
  {
    id: '4',
    slug: 'maple-lane-makeover',
    title: 'Maple Lane Before & After',
    category: 'Before & After',
    location: 'Maple Lane',
    year: 2023,
    duration: '2 Weeks',
    heroImage: '/images/maple_lane_makeover_1782376602581.jpg',
    beforeImage: '/images/patio_design_1782376081660.jpg',
    afterImage: '/images/maple_lane_makeover_1782376602581.jpg',
    gallery: [
      '/images/maple_lane_makeover_1782376602581.jpg',
      '/images/patio_design_1782376081660.jpg'
    ],
    description: 'We pulled 40 yards of overgrown ivy and turned a neglected slope into a stone terrace with evening lighting.',
    stats: [
      { label: 'Debris Removed', value: '40 Yards' },
      { label: 'New Plantings', value: '120' },
      { label: 'Lighting Fixtures', value: '18' }
    ],
    tags: ['Transformation', 'Landscape Lighting', 'Retaining Walls']
  },
  {
    id: '5',
    slug: 'cedar-grove-irrigation',
    title: 'Cedar Grove Smart Irrigation',
    category: 'Irrigation',
    location: 'Cedar Grove',
    year: 2024,
    duration: '1 Week',
    heroImage: '/images/cedar_grove_irrigation_1782376621935.jpg',
    gallery: [
      '/images/cedar_grove_irrigation_1782376621935.jpg'
    ],
    description: 'A comprehensive smart irrigation retrofit for a large residential estate, reducing water usage by over 40%.',
    stats: [
      { label: 'Water Saved', value: '40% Annually' },
      { label: 'Zones Upgraded', value: '14' },
      { label: 'Smart Controllers', value: '2' }
    ],
    tags: ['WaterSense', 'Smart Tech', 'Conservation']
  },
  {
    id: '6',
    slug: 'riverside-commercial',
    title: 'Riverside Corporate Campus',
    category: 'Commercial',
    location: 'Riverside Office Park',
    year: 2023,
    duration: '8 Weeks',
    heroImage: '/images/riverside_commercial_1782376645512.jpg',
    gallery: [
      '/images/riverside_commercial_1782376645512.jpg'
    ],
    description: 'A complete overhaul of a corporate campus landscape, focusing on low-maintenance native plantings and inviting outdoor employee gathering spaces.',
    stats: [
      { label: 'Area Transformed', value: '3.5 Acres' },
      { label: 'Native Trees', value: '45' },
      { label: 'Seating Areas', value: '8' }
    ],
    tags: ['Commercial', 'Native Plants', 'Low Maintenance']
  },
  {
    id: '7',
    slug: 'sunfield-seasonal',
    title: 'Sunfield Seasonal Transformation',
    category: 'Residential',
    location: 'Sunfield Heights',
    year: 2024,
    duration: 'Ongoing',
    heroImage: '/images/sunfield_seasonal_1782376662936.jpg',
    gallery: [
      '/images/sunfield_seasonal_1782376662936.jpg'
    ],
    description: 'A showcase of our premium year-round maintenance program, highlighting the seasonal color rotations and meticulous lawn care.',
    stats: [
      { label: 'Maintenance Plan', value: 'Year-Round' },
      { label: 'Seasonal Displays', value: '4 per year' },
      { label: 'Lawn Area', value: '15,000 Sq Ft' }
    ],
    tags: ['Lawn Care', 'Seasonal Color', 'Maintenance']
  },
  {
    id: '8',
    slug: 'kessler-tree-restoration',
    title: 'Kessler Urban Tree Restoration',
    category: 'Tree Services',
    location: 'Kessler Park',
    year: 2022,
    duration: '2 Weeks',
    heroImage: '/images/kessler_tree_restoration_1782376684411.jpg',
    gallery: [
      '/images/kessler_tree_restoration_1782376684411.jpg'
    ],
    description: 'Expert structural pruning and soil health treatments for a collection of century-old oak trees on a historic property.',
    stats: [
      { label: 'Trees Treated', value: '12 Heritage Oaks' },
      { label: 'Canopy Raised', value: '15 Feet' },
      { label: 'Health Interventions', value: 'Deep Root Fertilization' }
    ],
    tags: ['Arborist', 'Structural Pruning', 'Tree Health']
  }
];
