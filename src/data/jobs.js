import { images } from './images';

export const careerHeader = {
  eyebrow: 'CAREERS AT MESA',
  title: 'Grow in a culture that values craft.',
  description:
    'We are building a lasting specialty coffee team in Kannur — one defined by curiosity, fair schedules, daily learning, and quiet hospitality.',
  breadcrumbs: [
    { label: 'Home', to: '/' },
    { label: 'Career' },
  ],
  image: images.pageHeaders.career,
  imageCaption: 'Barista, Roastery & Bakery Craft',
};

export const careerPerks = {
  eyebrow: 'WHY WORK WITH US',
  title: 'Care for the people behind the bar.',
  subtitle:
    'Hospitality flourishes when the team feels grounded, fairly compensated, and proud of their craft.',
  items: [
    {
      id: 'training',
      icon: 'BookOpen',
      title: 'Weekly Cupping & Training',
      description:
        'Structured sensory sessions, roast profiling workshops, and SCA-aligned espresso calibration during paid hours.',
    },
    {
      id: 'schedules',
      icon: 'Clock',
      title: 'Thoughtful Schedules',
      description:
        'Five-day workweeks with two consecutive days off and transparent rosters shared two weeks in advance.',
    },
    {
      id: 'meals',
      icon: 'Utensils',
      title: 'Staff Meals & Daily Coffee',
      description:
        'Freshly prepared family-style lunches, unlimited seasonal pours on shift, and two 250g bean bags monthly.',
    },
    {
      id: 'growth',
      icon: 'TrendingUp',
      title: 'Long-Term Growth',
      description:
        'Clear pathways from junior barista to roastery apprentice, lead trainer, or cafe management as Mesa expands.',
    },
  ],
};

export const openPositionsHeader = {
  eyebrow: 'OPEN ROLES',
  title: 'Current opportunities in Kannur.',
  subtitle: 'Select a role to read responsibilities, expectations, and how to apply below.',
};

export const jobOpenings = [
  {
    id: 'barista',
    title: 'Barista',
    location: 'Kannur, Kerala',
    type: 'Full-time',
    experience: '0–2 years',
    summary:
      'Craft daily espresso and hand-brewed filter coffees while welcoming guests with calm, attentive hospitality.',
    responsibilities: [
      'Dial in morning espresso and pour-over recipes alongside the senior bar team.',
      'Prepare steamed milk beverages, cold infusions, and botanical signatures consistently.',
      'Maintain immaculate bar cleanliness, calibrated grinders, and organised inventory.',
      'Share tasting notes and origin stories warmly without overwhelming guests.',
    ],
    requirements: [
      'Genuine curiosity for specialty coffee, tea, and seasonal flavours.',
      'Calm demeanour during busy morning and weekend service hours.',
      'Prior cafe experience appreciated, though thorough in-house training is provided.',
    ],
  },
  {
    id: 'senior-barista',
    title: 'Senior Barista',
    location: 'Kannur, Kerala',
    type: 'Full-time',
    experience: '2+ years',
    summary:
      'Lead bar quality control, mentor junior baristas, and guide seasonal beverage R&D across espresso and filter.',
    responsibilities: [
      'Oversee daily espresso extraction profiles, water mineral checks, and brew ratios.',
      'Train junior team members on milk texturing, V60 pours, and workflow efficiency.',
      'Co-host Saturday public cuppings and monthly hands-on home-brewing workshops.',
      'Collaborate with the Head Barista on quarterly signature drink development.',
    ],
    requirements: [
      'Minimum two years on a specialty espresso and manual brew bar.',
      'Strong sensory calibration and patience as a peer mentor.',
      'Confidence managing bar flow during peak weekend brunches.',
    ],
  },
  {
    id: 'cafe-manager',
    title: 'Cafe Manager',
    location: 'Kannur, Kerala',
    type: 'Full-time',
    experience: '3+ years',
    summary:
      'Steward daily floor operations, team scheduling, supplier relationships, and the unhurried atmosphere guests remember.',
    responsibilities: [
      'Lead front-of-house service standards, guest recovery, and reservation planning.',
      'Prepare weekly staff rosters, track inventory par levels, and manage local vendors.',
      'Coordinate private dining buyouts and off-site mobile espresso catering logistics.',
      'Foster a supportive, accountable environment across bar, bakery, and floor teams.',
    ],
    requirements: [
      'Three or more years leading hospitality, restaurant, or specialty cafe operations.',
      'Strong operational discipline paired with warm, composed leadership.',
      'Fluency in English and Malayalam preferred.',
    ],
  },
  {
    id: 'pastry-chef',
    title: 'Pastry Chef',
    location: 'Kannur, Kerala',
    type: 'Full-time',
    experience: '2+ years',
    summary:
      'Bake laminated viennoiserie, sourdough loaves, and seasonal tarts paired specifically to our roast profiles.',
    responsibilities: [
      'Prepare daily batches of croissants, cardamom knots, pain au chocolat, and cakes.',
      'Manage 48-hour cold fermentation schedules, lamination temperatures, and oven baking.',
      'Experiment with local Kerala ingredients including jaggery, nutmeg, cacao, and citrus.',
      'Uphold strict food safety, ingredient traceability, and zero-waste kitchen habits.',
    ],
    requirements: [
      'Hands-on professional experience with laminated doughs and artisanal baking.',
      'Comfort starting early morning production shifts smoothly.',
      'Attention to subtle texture, crust balance, and seasonal presentation.',
    ],
  },
  {
    id: 'customer-experience-associate',
    title: 'Customer Experience Associate',
    location: 'Kannur, Kerala',
    type: 'Full-time / Part-time',
    experience: '0–2 years',
    summary:
      'Serve as the first welcoming voice at our counter, guiding retail bean picks, table seating, and subscription enquiries.',
    responsibilities: [
      'Welcome arriving guests, coordinate table seating, and present seasonal menus.',
      'Advise visitors on choosing whole-bean bags based on their home brewing setup.',
      'Handle retail packaging, online dispatch packing, and table reservation enquiries.',
      'Support smooth communication between floor guests and the espresso bar.',
    ],
    requirements: [
      'Warm communication skills and genuine delight in hospitality.',
      'Organised, detail-oriented approach to bookings and retail orders.',
      'Interest in learning about coffee origins and brewing gear.',
    ],
  },
];

export const applicationContent = {
  eyebrow: 'APPLY NOW',
  title: 'Introduce yourself.',
  subtitle:
    'Even if your ideal role is paused, we are always glad to meet thoughtful people who care about coffee and craft.',
  successTitle: 'Application submitted.',
  successMessage:
    'Thank you for applying to Mesa Coffee. Our team reviews every application carefully and will contact shortlisted candidates within five working days.',
};

