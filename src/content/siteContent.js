export const organisation = {
  name: 'Hands 4 Nature Africa',
  description: 'Working with communities to restore nature, protect ecosystems and promote sustainable livelihoods.',
  registration: 'Registered Community-Based Organisation (CBO)',
  vision: 'To restore, conserve and protect nature and the ecosystem.',
  mission: 'To advance environmental conservation, nature restoration and sustainable livelihoods through community engagement, youth empowerment, sustainable agriculture, green innovation and climate action.',
  values: ['Accountability', 'Integrity', 'Quality', 'Equality', 'Honesty', 'Teamwork', 'Transparency'],
};

export const contactInfo = {
  location: 'Kithoma-Kanyatsi Town Council, Kasese District, Uganda',
  telephone: '+256 760 622 323',
  telephoneLocal: '0760 622 323',
  telephoneLink: 'tel:+256760622323',
  hours: 'Monday – Friday, 8:00 AM – 6:00 PM (East Africa Time)',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Kithoma-Kanyatsi+Town+Council%2C+Kasese+District%2C+Uganda',
};

export const programmeLinks = [
  ['Environmental Conservation', '/programmes/environmental-conservation'],
  ['Sustainable Agriculture', '/programmes/sustainable-agriculture'],
  ['Green Skilling & Eco-Investment', '/programmes/green-skilling'],
  ['Clean Energy Access', '/programmes/clean-energy'],
  ['Forest & Landscape Restoration', '/programmes/forest-restoration'],
  ['Climate Advocacy', '/programmes/climate-advocacy'],
];

const illustrative = (src, alt) => ({ src, alt, label: 'Illustrative image' });

export const heroSlides = {
  home: [
    illustrative('/images/1-community-planting.jpg', 'Illustrative community tree planting on a green hillside.'),
    illustrative('/images/who-we-are.jpg', 'Illustrative close view of a person planting a tree seedling.'),
    illustrative('/images/2-seedling-hands.jpg', 'Illustrative hands tending a young tree seedling.'),
  ],
  about: [
    illustrative('/images/who-we-are.jpg', 'Illustrative tree planting in a green landscape.'),
    illustrative('/images/1-community-planting.jpg', 'Illustrative community planting in a hillside landscape.'),
    illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland habitat and birdlife.'),
  ],
  programmes: [
    illustrative('/images/sustainable-agriculture.jpg', 'Illustrative sustainable agriculture in a green landscape.'),
    illustrative('/images/green-skilling.jpg', 'Illustrative tree nursery work.'),
    illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland conservation.'),
  ],
  projects: [
    illustrative('/images/4-tree-nursery.jpg', 'Illustrative tree nursery work.'),
    illustrative('/images/2-seedling-hands.jpg', 'Illustrative seedling care.'),
    illustrative('/images/1-community-planting.jpg', 'Illustrative community tree planting.'),
  ],
  news: [
    illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland habitat.'),
    illustrative('/images/sustainable-agriculture.jpg', 'Illustrative sustainable agriculture.'),
    illustrative('/images/1-community-planting.jpg', 'Illustrative community planting.'),
  ],
  getInvolved: [
    illustrative('/images/green-skilling.jpg', 'Illustrative green skills and nursery work.'),
    illustrative('/images/1-community-planting.jpg', 'Illustrative community tree planting.'),
    illustrative('/images/4-tree-nursery.jpg', 'Illustrative tree nursery work.'),
  ],
  contact: [
    illustrative('/images/1-community-planting.jpg', 'Illustrative community tree planting.'),
    illustrative('/images/who-we-are.jpg', 'Illustrative tree planting in a green landscape.'),
    illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland habitat.'),
  ],
  resources: [
    illustrative('/images/2-seedling-hands.jpg', 'Illustrative seedling care.'),
    illustrative('/images/sustainable-agriculture.jpg', 'Illustrative sustainable agriculture.'),
    illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland habitat.'),
  ],
  default: [illustrative('/images/3-wetland-heron.jpg', 'Illustrative wetland habitat and birdlife.')],
};

export const getHeroSlides = (eyebrow, image) => {
  const key = {
    'Who we are': 'about',
    'Our programmes': 'programmes',
    'Our projects': 'projects',
    'Media centre': 'news',
    'Get involved': 'getInvolved',
    'Contact us': 'contact',
    Resources: 'resources',
  }[eyebrow] || 'default';
  const slides = heroSlides[key];
  if (key === 'programmes' && image?.startsWith('https://images.unsplash.com/')) {
    return [illustrative(image, `${eyebrow} — illustrative environmental photograph.`)];
  }
  if (!image || !image.startsWith('/images/') || slides.some((slide) => slide.src === image)) return slides;
  return [illustrative(image, `${eyebrow} — illustrative environmental photograph.`), ...slides.filter((slide) => slide.src !== image)].slice(0, 3);
};
