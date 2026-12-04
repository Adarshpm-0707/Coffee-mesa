import { images } from './images';

export const servicesHeader = {
  eyebrow: 'SERVICES & HOSPITALITY',
  title: 'Mesa beyond the morning counter.',
  description:
    'From quiet daily table service to custom espresso bars for weddings, creative studios, and home brewers across Kerala.',
  breadcrumbs: [
    { label: 'Home', to: '/' },
    { label: 'Services' },
  ],
  image: images.pageHeaders.services,
  imageCaption: 'Small-Batch Cast-Iron Roasting',
};

export const servicesList = [
  {
    id: 'dine-in',
    icon: 'Armchair',
    title: 'Dine-in',
    description:
      'Unrushed courtyard and indoor seating in Kannur with table service, morning Viennoiserie, and bespoke single-origin filter pours brewed tableside.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
  {
    id: 'takeaway',
    icon: 'ShoppingBag',
    title: 'Takeaway',
    description:
      'Thoughtfully packed espresso drinks, cold brews in reusable glass flasks, and warm pastry boxes prepared swiftly for coastal mornings on the move.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
  {
    id: 'catering-events',
    icon: 'Sparkles',
    title: 'Catering and Events',
    description:
      'A full-service mobile espresso and pour-over bar staffed by Mesa baristas for gallery openings, conferences, coastal weddings, and brand launches.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
  {
    id: 'private-gatherings',
    icon: 'Users',
    title: 'Private Gatherings',
    description:
      'After-hours buyouts of our teak dining room and garden courtyard for intimate dinners, book launches, and curated tasting menus up to 45 guests.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
  {
    id: 'coffee-beans-retail',
    icon: 'Package',
    title: 'Coffee Beans and Retail',
    description:
      'Whole-bean and custom-ground 250g bags roasted weekly in small batches, paired with Hario drippers, linen filters, and stoneware ceramics.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
  {
    id: 'barista-workshops',
    icon: 'GraduationCap',
    title: 'Barista Workshops',
    description:
      'Intimate hands-on sessions covering pour-over geometry, home espresso dialing, and sensory cupping led by our head roaster and lead baristas.',
    linkLabel: 'Learn more',
    linkTo: '/contact',
  },
];

export const processSection = {
  eyebrow: 'HOW IT WORKS',
  title: 'Three quiet steps from enquiry to pour.',
  subtitle:
    'Whether booking our mobile espresso bar or subscribing to weekly roasts, every collaboration follows a clear, unhurried rhythm.',
  steps: [
    {
      step: '01',
      title: 'Share your plans',
      description:
        'Send us your guest count, venue, or brewing preferences through our enquiry form. We respond within one business day.',
    },
    {
      step: '02',
      title: 'Curate & roast',
      description:
        'Together we select seasonal single-origin lots, custom botanical syrups, and pastry pairings roasted fresh that week.',
    },
    {
      step: '03',
      title: 'Pour & host',
      description:
        'Our baristas arrive early to calibrate grinders, test water chemistry, and deliver calm, seamless hospitality for your guests.',
    },
  ],
};

export const retailHighlight = {
  eyebrow: 'ROASTERY SUBSCRIPTION',
  title: 'Freshly roasted Kerala origins, delivered to your kitchen.',
  description:
    'Every fortnight we ship 250g or 500g bags roasted within 48 hours of dispatch, complete with brew recipes tailored to your V60, AeroPress, French press, or espresso machine.',
  highlights: [
    'Roasted every Tuesday and Friday in 6kg cast-iron drum batches',
    'Whole bean or ground to order with harvest & elevation notes',
    'Flexible fortnightly or monthly cadence with zero lock-in',
  ],
  ctaLabel: 'Start a Subscription Enquiry',
  ctaTo: '/contact',
  image: images.servicesRetail,
};

