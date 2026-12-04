import { images } from './images';

export const aboutHeader = {
  eyebrow: 'ABOUT MESA',
  title: 'Slow coffee from the Western Ghats to the sea.',
  description:
    'Founded in Kannur in 2021, Mesa Coffee brings together smallholder estate coffee, patient roasting, and warm coastal architecture.',
  breadcrumbs: [
    { label: 'Home', to: '/' },
    { label: 'About Us' },
  ],
  image: images.pageHeaders.about,
  imageCaption: 'Kannur Bungalow · Est. 2021',
};

export const ourStory = {
  eyebrow: 'OUR STORY',
  title: 'Built around a single table and a six-kilo roaster.',
  paragraphs: [
    'Mesa — Spanish for table — began with a simple observation: Indian specialty coffee deserved a room as thoughtful as the estates growing it. Too often, remarkable cherries harvested in Wayanad and Chikmagalur were exported abroad before local neighbourhoods ever tasted them.',
    'In 2021, we restored a quiet 1960s timber-and-laterite bungalow two streets from Payyambalam Beach. We installed a 6-kilogram drum roaster in the back room, invited local potters to throw stoneware cups, and opened our doors at seven-thirty each morning.',
    'Five years later, every decision still happens around that shared table: cupping new micro-lots alongside growers, baking laminated dough before sunrise, and taking the extra minute to pull every espresso with calm precision.',
  ],
  image: images.aboutStory,
};

export const milestones = {
  eyebrow: 'TIMELINE',
  title: 'Five years in steady rhythm.',
  items: [
    {
      year: '2021',
      title: 'Founding in Kannur',
      description:
        'Mesa opens its first 24-seat room near Payyambalam Beach, pouring washed single-origin coffee sourced from three family farms in Wayanad.',
    },
    {
      year: '2022',
      title: 'The Micro-Roastery',
      description:
        'We bring roasting entirely in-house with a 6kg cast-iron drum roaster, introducing public Saturday cuppings and seasonal retail bags.',
    },
    {
      year: '2024',
      title: 'Bakery & Direct Partnerships',
      description:
        'Our laminated pastry kitchen launches alongside multi-year harvest commitments with seven estates across Karnataka, Tamil Nadu, and Kerala.',
    },
    {
      year: '2026',
      title: 'Mesa Today',
      description:
        'A community space for morning filter rituals, hands-on barista workshops, bespoke event catering, and small-batch coffee shipped across India.',
    },
  ],
};

export const values = {
  eyebrow: 'WHAT GUIDES US',
  title: 'Four convictions we never compromise.',
  items: [
    {
      id: 'transparency',
      title: 'Origin Transparency',
      description:
        'Every bag and menu card lists the estate, varietal, altitude, and processing method — honoring the hands behind the harvest.',
    },
    {
      id: 'unhurried-craft',
      title: 'Unhurried Craft',
      description:
        'Great coffee cannot be hurried. From 48-hour sourdough fermentation to 18-hour cold infusions, patience is our primary ingredient.',
    },
    {
      id: 'regional-expression',
      title: 'Regional Expression',
      description:
        'We celebrate Malabar botanicals — green cardamom, palmyra jaggery, wild honey, and tamarind — without masking the bean.',
    },
    {
      id: 'quiet-hospitality',
      title: 'Quiet Hospitality',
      description:
        'Warmth without noise. Every guest receives unhurried attention whether ordering a quick espresso or spending the afternoon reading.',
    },
  ],
};

export const stats = [
  { id: 'years', value: 5, suffix: '+', label: 'Years Roasting' },
  { id: 'cups', value: 180, suffix: 'k+', label: 'Cups Served' },
  { id: 'origins', value: 14, suffix: '', label: 'Estate Origins' },
  { id: 'team', value: 18, suffix: '', label: 'Team Members' },
];

export const teamSection = {
  eyebrow: 'THE TEAM',
  title: 'Hands behind every pour.',
  subtitle:
    'Roasters, baristas, bakers, and hosts dedicated to quiet precision and generous hospitality.',
  members: [
    {
      id: 'arjun-menon',
      name: 'Arjun Menon',
      role: 'Founder & Head Roaster',
      bio: 'Trained as an architect before spending four years across estates in Chikmagalur and Melbourne, Arjun oversees green buying and weekly roast profiling.',
      image: images.team.arjun,
    },
    {
      id: 'meera-nair',
      name: 'Meera Nair',
      role: 'Head Barista & Beverage Director',
      bio: 'A Q-Grader and sensory judge who designs Mesa’s seasonal signatures and leads our Saturday pour-over workshops.',
      image: images.team.meera,
    },
    {
      id: 'rohan-varma',
      name: 'Rohan Varma',
      role: 'Cafe Operations Lead',
      bio: 'Steward of the main floor and event catering team, ensuring every morning rush unfolds with unhurried poise.',
      image: images.team.rohan,
    },
    {
      id: 'ananya-krishnan',
      name: 'Ananya Krishnan',
      role: 'Head Pastry Chef',
      bio: 'Specialising in wild-fermented viennoiserie using cultured butter, stone-milled flours, and regional spices from northern Kerala.',
      image: images.team.ananya,
    },
  ],
};

