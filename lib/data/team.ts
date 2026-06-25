export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  specialties: string[];
  certifications?: string[];
  linkedin?: string;
};

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Marcus Vreeland',
    role: 'Co-Founder & Lead Designer',
    bio: 'With over 20 years of experience in landscape architecture, Marcus brings a visionary approach to integrating natural environments with built structures.',
    photo: '/images/team_marcus_1782377567647.jpg',
    specialties: ['Garden Architecture', 'Master Planning'],
    certifications: ['Licensed Landscape Architect'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: '2',
    name: 'Elena Vreeland',
    role: 'Co-Founder & Operations',
    bio: 'Elena ensures that every project runs seamlessly from initial consultation to final walkthrough, managing our crews and client communications.',
    photo: '/images/team_elena_1782377582029.jpg',
    specialties: ['Client Relations', 'Project Management'],
    linkedin: 'https://linkedin.com'
  },
  {
    id: '3',
    name: 'Daniel Park',
    role: 'Senior Arborist',
    bio: 'Daniel is passionate about preserving the urban canopy. He oversees all complex tree care operations and health assessments.',
    photo: '/images/team_daniel_1782377596610.jpg',
    specialties: ['Tree Health', 'Structural Pruning'],
    certifications: ['ISA Certified Arborist']
  },
  {
    id: '4',
    name: 'Sofia Reyes',
    role: 'Irrigation Specialist',
    bio: 'An expert in water conservation, Sofia designs and implements smart irrigation systems that keep landscapes lush while reducing water waste.',
    photo: '/images/team_sofia_1782377608989.jpg',
    specialties: ['Water Systems', 'Drip Irrigation'],
    certifications: ['EPA WaterSense Partner']
  },
  {
    id: '5',
    name: 'Tom Hargrove',
    role: 'Hardscape Lead',
    bio: 'Tom is a master mason whose attention to detail ensures that every patio, wall, and walkway we build stands the test of time.',
    photo: '/images/team_tom_1782377629662.jpg',
    specialties: ['Stonework & Masonry', 'Outdoor Structures']
  },
  {
    id: '6',
    name: 'Priya Nair',
    role: 'Seasonal Crew Manager',
    bio: 'Priya leads our maintenance teams, ensuring that our clients\' properties look immaculate across all four seasons.',
    photo: '/images/team_priya_1782377645116.jpg',
    specialties: ['Maintenance Programs', 'Horticultural Care']
  }
];
