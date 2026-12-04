import { images } from './images';

export const siteConfig = {
  brand: {
    wordmark: 'MESA',
    name: 'MESA COFFEE',
    eyebrow: 'SPECIALTY COFFEE · KERALA',
    tagline: 'Coffee, slowly and well.',
    footerBlurb:
      'An independent specialty coffee house and micro-roastery on the Malabar coast, celebrating high-elevation Indian estates and unhurried daily rituals.',
    copyright: '© 2026 Mesa Coffee. All rights reserved.',
  },
  contact: {
    addressLine1: '14/28 Payyambalam Beach Road',
    addressLine2: 'Burnassery, Kannur, Kerala 670001',
    shortAddress: 'Payyambalam Beach Road, Kannur, Kerala',
    phone: '+91 497 270 4812',
    phoneHref: 'tel:+914972704812',
    email: 'hello@mesacoffee.in',
    emailHref: 'mailto:hello@mesacoffee.in',
    careersEmail: 'careers@mesacoffee.in',
    mapEmbedUrl: 'https://www.google.com/maps?q=Kannur,+Kerala&output=embed',
    directionsUrl: 'https://maps.google.com/?q=Kannur,+Kerala',
  },
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 9:30 PM' },
    { days: 'Saturday – Sunday', time: '8:00 AM – 10:30 PM' },
    { days: 'Public Cupping', time: 'Saturdays · 11:00 AM' },
  ],
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@mesacoffee.in', href: 'https://instagram.com' },
    { id: 'twitter', label: 'X (Twitter)', handle: '@mesacoffee_in', href: 'https://x.com' },
    { id: 'facebook', label: 'Facebook', handle: 'Mesa Coffee Kannur', href: 'https://facebook.com' },
  ],
  footer: {
    quickLinksTitle: 'Explore',
    hoursTitle: 'Opening Hours',
    contactTitle: 'Visit & Contact',
    newsletterTitle: 'The Roastery Dispatch',
    newsletterDescription:
      'Seasonal micro-lot releases, cupping mornings, and quiet notes from Kannur.',
    newsletterPlaceholder: 'Your email address',
    newsletterButton: 'Subscribe',
    newsletterSuccess: 'Thank you. You are on our seasonal roast list.',
  },
  pageMeta: {
    home: {
      title: 'MESA COFFEE — Specialty Coffee · Kerala',
      description:
        'Coffee, slowly and well. Small-batch single-origin coffee roasted and brewed in Kannur, Kerala.',
    },
    about: {
      title: 'About Us — MESA COFFEE',
      description:
        'Discover the story, roasting philosophy, team, and estate partnerships behind Mesa Coffee in Kannur, Kerala.',
    },
    menu: {
      title: 'Menu — MESA COFFEE',
      description:
        'Explore Mesa Coffee’s seasonal espresso bar, hand-brewed single origins, cold extractions, botanical teas, and house pastries.',
    },
    services: {
      title: 'Services — MESA COFFEE',
      description:
        'Dine-in, espresso bar catering, private gatherings, retail beans, and barista workshops at Mesa Coffee.',
    },
    contact: {
      title: 'Contact Us — MESA COFFEE',
      description:
        'Reserve a table, plan a private gathering, or reach the Mesa Coffee roastery team in Kannur, Kerala.',
    },
    career: {
      title: 'Career — MESA COFFEE',
      description:
        'Join the baristas, roasters, bakers, and hosts crafting hospitality at Mesa Coffee in Kerala.',
    },
    notFound: {
      title: 'Page Not Found — MESA COFFEE',
      description: 'The page you were looking for could not be found at Mesa Coffee.',
    },
  },
  homeContent: {
    hero: {
      eyebrow: 'SPECIALTY COFFEE · KERALA',
      mobileEdition: ['EST. 2021', 'KANNUR COAST', 'SINGLE ORIGIN'],
      mobileTag: '9-BAR CRAFT',
      mobileStats: [
        { value: '1,350m', label: 'Estate Altitude' },
        { value: '6kg', label: 'Drum Batch' },
        { value: '18h', label: 'Cold Steep' },
      ],
      headline: 'Coffee, slowly and well.',
      headlineLines: ['Coffee, slowly', 'and well.'],
      subtext:
        'Single-origin harvests from the Western Ghats, roasted in small batches and brewed to order by the sea in Kannur.',
      specs: [
        '01 · Single-Origin Estates',
        '02 · 6kg Cast-Iron Drum Roast',
        '03 · Payyambalam, Kannur',
      ],
      primaryCta: { label: 'View Menu', to: '/menu' },
      secondaryCta: { label: 'Visit Us', to: '/contact' },
    },
    storyStrip: {
      eyebrow: 'OUR PHILOSOPHY',
      originTag: 'Wayanad · Chikmagalur · Kannur',
      title: 'Rooted in the hills, poured beside the coast.',
      imageCaption: 'Kannur Roastery — Post-roast cooling in small 6kg lots',
      paragraphs: [
        'Mesa begins in mist-covered estates across Wayanad, Chikmagalur, and the Biligirirangana Hills. We work closely with growers who harvest ripe cherries by hand and dry them slowly on raised beds.',
        'Back in our Kannur roastery, every lot is profiled on a cast-iron drum to preserve clarity, florals, and gentle sweetness — never rushed, never masked.',
      ],
      roastMeta: [
        { label: 'Estate Elevation', value: '1,100–1,450m' },
        { label: 'Roast Schedule', value: 'Tue & Fri · 6kg' },
      ],
      ctaLabel: 'Read Our Story',
      ctaTo: '/about',
    },
    signatureSection: {
      eyebrow: 'SIGNATURE POURS',
      title: 'Composed for the season.',
      subtitle:
        'Four house staples balancing crisp espresso structure with Malabar botanicals and natural unrefined sweeteners.',
      viewAllLabel: 'Explore Full Menu',
      viewAllTo: '/menu',
    },
    whyMesa: {
      eyebrow: 'WHY MESA',
      title: 'Three quiet commitments in every cup.',
      subtitle:
        'Precision sourcing, deliberate roasting, and calm attentive hospitality guide everything that crosses our bar.',
      pillars: [
        {
          id: 'single-origin',
          icon: 'MapPin',
          title: 'Single-origin beans',
          description:
            'Traceable seasonal lots sourced directly from shade-grown estates in Wayanad, Coorg, and Chikmagalur at peak harvest.',
        },
        {
          id: 'small-batch',
          icon: 'Flame',
          title: 'Small-batch roasting',
          description:
            'Roasted in 6-kilogram lots each Tuesday and Friday so every pour tastes lively, transparent, and true to terroir.',
        },
        {
          id: 'crafted-baristas',
          icon: 'Coffee',
          title: 'Crafted by baristas',
          description:
            'Dialed in every morning by our bar team with remineralised water, calibrated grinders, and measured extraction.',
        },
      ],
    },
    ambienceSection: {
      eyebrow: 'THE SPACE',
      title: 'Limestone, oiled teak, and morning light.',
      subtitle:
        'Designed as an antidote to hurried counters — a serene room for quiet mornings, reading, and lingering conversations.',
    },
    testimonialsSection: {
      eyebrow: 'GUEST NOTES',
      title: 'Warm words from regular tables.',
      subtitle: 'Reflections from writers, travellers, and neighbours who spend their mornings at Mesa.',
    },
    hoursLocationSection: {
      eyebrow: 'VISIT KANNUR',
      title: 'Find a seat by the courtyard.',
      subtitle:
        'Steps away from Payyambalam Beach, our cafe opens early for morning pours and stays warm well past dusk.',
      ctaLabel: 'Reserve a Table',
      ctaTo: '/contact',
    },
    finalCta: {
      eyebrow: 'RESERVATIONS & ROASTERY',
      title: 'Settle in for your next quiet hour.',
      description:
        'Reserve a corner table for weekend brunch, book a Saturday morning cupping, or arrange our mobile espresso bar for your gathering.',
      primaryCta: { label: 'Book a Table', to: '/contact' },
      secondaryCta: { label: 'Browse Services', to: '/services' },
    },
  },
  contactContent: {
    header: {
      eyebrow: 'CONTACT US',
      title: 'Write to the roastery.',
      description:
        'Whether reserving a quiet table, planning private hospitality, or ordering wholesale coffee, we read every note personally.',
      breadcrumbs: [
        { label: 'Home', to: '/' },
        { label: 'Contact Us' },
      ],
      image: images.pageHeaders.contact,
      imageCaption: 'Payyambalam Beach Road, Kannur',
    },
    formTitle: 'Send an enquiry',
    formDescription:
      'Share your preferred date, guest count, or question below. We reply within one business day.',
    subjects: [
      'Table Reservation',
      'Private Gatherings & Events',
      'Coffee Beans & Wholesale',
      'Barista Workshops',
      'General Enquiry',
    ],
    successTitle: 'Message received.',
    successMessage:
      'Thank you for writing to Mesa Coffee. Our hospitality lead in Kannur will respond shortly.',
    detailsTitle: 'Cafe & Roastery Details',
    mapTitle: 'Find us in Kannur',
    mapDescription:
      'Located two streets inland from Payyambalam shoreline with bicycle racks and courtyard seating.',
  },
  notFoundContent: {
    eyebrow: 'ERROR 404',
    title: 'Page not found.',
    description:
      'The table or page you were looking for has moved or no longer exists. Return to the main bar to continue.',
    ctaLabel: 'Back to Home',
  },
};

