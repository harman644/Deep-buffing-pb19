/**
 * Deep Rubbing PB19 — Detailing Studio Content & Media Configuration
 *
 * Update studio photography, service descriptions, or gallery items directly
 * in this file to refresh images across the website.
 */

export const STUDIO_INFO = {
  brandName: 'DEEP RUBBING PB19',
  subtitle: 'DETAILING STUDIO — BARNALA',
  logoSrc: '/assets/aistudio/F2F23D2A-B04F-4C53-BDC2-7EE492424CA9_c3030d72.jpeg',
  phoneDisplay: '8284097631',
  phoneHref: 'tel:+918284097631',
  whatsappNumber: '918284097631',
  bookingEmail: 'deepghgagat@gmail.com',
  emailHref: 'mailto:deepghgagat@gmail.com',
  instagramHandle: '@deep_rubbing_pb19',
  instagramUrl: 'https://www.instagram.com/deep_rubbing_pb19/',
  instagramSecondaryHandle: '@dr.19.detailing.hub',
  facebookName: 'Deep Jandhu',
  facebookFollowers: '18K Followers',
  facebookBio:
    'Ceramic Coating · Graphene Coating · Deep Cleaning · Detailing · Denting & Painting',
  // Replace with your direct facebook.com/profile-slug URL anytime
  facebookUrl: 'https://www.facebook.com/search/top?q=Deep%20Jandhu%20Barnala',
  addressLine1: 'Near Trident Factory,',
  addressLine2: 'Raikot Road,',
  addressLine3: 'Barnala, Punjab, India.',
  fullAddress: 'Near Trident Factory, Raikot Road, Barnala, Punjab, India.',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Trident+Factory+Raikot+Road+Barnala+Punjab+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Near+Trident+Factory+Raikot+Road+Barnala+Punjab+India',
} as const;

export const STUDIO_IMAGES = {
  heroSuv: '/src/assets/images/hero_luxury_suv_studio_1797260893924.jpg',
  ppf: '/src/assets/images/service_ppf_installation_1797260895613.jpg',
  ceramic: '/src/assets/images/service_ceramic_coating_1797260893492.jpg',
  graphene: '/src/assets/images/service_graphene_finish_1797260894390.jpg',
  rubbing: '/src/assets/images/about_paint_correction_1797260895119.jpg',
  importedProducts: '/src/assets/images/studio_imported_care_kit_1797260894515.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface BrandValue {
  index: string;
  title: string;
  description: string;
}

export const BRAND_VALUES: BrandValue[] = [
  {
    index: '01',
    title: 'PASSION',
    description: 'Driven by love for automobiles.',
  },
  {
    index: '02',
    title: 'PRECISION',
    description: 'Every detail deserves attention.',
  },
  {
    index: '03',
    title: 'PERFECTION',
    description: 'A finish worth experiencing.',
  },
];

export interface SignatureServiceItem {
  id: string;
  index: string;
  title: string;
  italicWord: string;
  bookingValue: string;
  tagline: string;
  image: string;
  imageAlt: string;
}

export const SIGNATURE_SERVICES: SignatureServiceItem[] = [
  {
    id: 'ppf-featured',
    index: '01',
    title: 'Paint Protection Film',
    italicWord: 'PPF',
    bookingValue: 'PPF',
    tagline: 'Preserve original factory finish with precision-fitted exterior protection.',
    image: STUDIO_IMAGES.ppf,
    imageAlt: 'Specialist installing transparent paint protection film on a black vehicle fender at Deep Rubbing PB19',
  },
  {
    id: 'ceramic-featured',
    index: '02',
    title: 'Ceramic',
    italicWord: 'Coating',
    bookingValue: 'Ceramic Coating',
    tagline: 'Liquid-glass gloss enhancement paired with intense hydrophobic surface protection.',
    image: STUDIO_IMAGES.ceramic,
    imageAlt: 'Macro hydrophobic water beading on black ceramic coated automotive paint',
  },
  {
    id: 'graphene-featured',
    index: '03',
    title: 'Graphene',
    italicWord: 'Coating',
    bookingValue: 'Graphene Coating',
    tagline: 'Refined mirror depth and advanced surface protection engineered for lasting brilliance.',
    image: STUDIO_IMAGES.graphene,
    imageAlt: 'Deep mirror-like graphene coated black coupe quarter panel in studio lighting',
  },
  {
    id: 'rubbing-featured',
    index: '04',
    title: 'Rubbing & Paint',
    italicWord: 'Correction',
    bookingValue: 'Rubbing',
    tagline: 'Multi-stage machine polishing to restore depth, clarity, and swirl-free showroom gloss.',
    image: STUDIO_IMAGES.rubbing,
    imageAlt: 'Professional machine polishing and paint correction on a luxury dark hood',
  },
];

export type TechnicalVisualVariant =
  | 'steam-wash'
  | 'foam-wash'
  | 'dry-cleaning'
  | 'deep-cleaning'
  | 'underbody-coating';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  bookingValue: string;
  highlights: string[];
  description: string;
  image?: string;
  imageAlt: string;
  technicalVariant?: TechnicalVisualVariant;
}

export const PROFESSIONAL_SERVICES: ServiceItem[] = [
  {
    id: 'service-ppf',
    number: '01',
    title: 'PAINT PROTECTION FILM (PPF)',
    bookingValue: 'PPF',
    highlights: [
      'Paint Protection Film',
      'Professional PPF Installation',
      'Exterior Paint Protection',
    ],
    description:
      'Preserve your vehicle’s original paint appearance with professional paint protection film solutions.',
    image: STUDIO_IMAGES.ppf,
    imageAlt: 'Professional PPF installation on a black sports car fender',
  },
  {
    id: 'service-ceramic',
    number: '02',
    title: 'CERAMIC COATING',
    bookingValue: 'Ceramic Coating',
    highlights: [
      'Professional Ceramic Coating',
      'Surface Preparation',
      'Paint Enhancement',
      'Hydrophobic Surface Protection',
    ],
    description:
      'Enhance your vehicle’s gloss and enjoy advanced surface protection with professional ceramic coating.',
    image: STUDIO_IMAGES.ceramic,
    imageAlt: 'Ceramic coated black paint showing uniform hydrophobic water beading',
  },
  {
    id: 'service-graphene',
    number: '03',
    title: 'GRAPHENE COATING',
    bookingValue: 'Graphene Coating',
    highlights: [
      'Graphene Coating',
      'Surface Preparation',
      'Paint Enhancement',
      'Advanced Surface Protection',
    ],
    description:
      'Give your vehicle a refined finish with professional graphene coating solutions.',
    image: STUDIO_IMAGES.graphene,
    imageAlt: 'Graphene coated dark luxury coupe finish inside detailing bay',
  },
  {
    id: 'service-rubbing',
    number: '04',
    title: 'RUBBING & PAINT CORRECTION',
    bookingValue: 'Rubbing',
    highlights: [
      'Professional Rubbing',
      'Machine Polishing',
      'Paint Correction',
      'Gloss Enhancement',
      'Paint Finishing',
    ],
    description:
      'Restore depth, clarity and shine to your vehicle’s exterior with professional paint care.',
    image: STUDIO_IMAGES.rubbing,
    imageAlt: 'Precision rotary machine polishing and paint correction',
  },
  {
    id: 'service-steam',
    number: '05',
    title: 'STEAM WASH',
    bookingValue: 'Steam Wash',
    highlights: [
      'Professional Steam Wash',
      'Exterior Steam Cleaning',
      'Detailed Vehicle Cleaning',
    ],
    description:
      'Experience professional steam-based vehicle cleaning with attention to detail.',
    imageAlt: 'Controlled studio steam cleaning process graphic',
    technicalVariant: 'steam-wash',
  },
  {
    id: 'service-foam',
    number: '06',
    title: 'FOAM WASH',
    bookingValue: 'Foam Wash',
    highlights: [
      'Premium Foam Wash',
      'Exterior Cleaning',
      'Professional Car Washing',
    ],
    description:
      'Enjoy a refreshing car wash with professional cleaning and a beautiful finish.',
    imageAlt: 'Thick snow foam wash surface lift process graphic',
    technicalVariant: 'foam-wash',
  },
  {
    id: 'service-dry-clean',
    number: '07',
    title: 'DRY CLEANING',
    bookingValue: 'Dry Cleaning',
    highlights: [
      'Interior Dry Cleaning',
      'Seat Cleaning',
      'Carpet Cleaning',
      'Interior Surface Cleaning',
    ],
    description:
      'Refresh your vehicle’s cabin with detailed interior cleaning.',
    imageAlt: 'Interior dry cleaning upholstery and carpet care graphic',
    technicalVariant: 'dry-cleaning',
  },
  {
    id: 'service-deep-clean',
    number: '08',
    title: 'DEEP CLEANING',
    bookingValue: 'Deep Cleaning',
    highlights: [
      'Complete Interior Deep Cleaning',
      'Dashboard Cleaning',
      'Seat Cleaning',
      'Carpet Cleaning',
      'Detailed Interior Care',
    ],
    description:
      'Give your vehicle’s interior a complete cleaning experience with careful attention to every surface.',
    imageAlt: 'Complete interior cabin deep cleaning schematic',
    technicalVariant: 'deep-cleaning',
  },
  {
    id: 'service-underbody',
    number: '09',
    title: 'UNDERBODY COATING',
    bookingValue: 'Underbody Coating',
    highlights: [
      'Vehicle Underbody Cleaning',
      'Underbody Coating',
      'Underside Surface Protection',
    ],
    description:
      'Professional underbody care and coating solutions for additional protection.',
    imageAlt: 'Vehicle chassis and underside protective coating graphic',
    technicalVariant: 'underbody-coating',
  },
];

export const IMPORTED_PRODUCTS_SERVICE = {
  number: '10',
  title: 'SPECIAL IMPORTED PRODUCTS',
  subtitle: 'STUDIO-GRADE FORMULATIONS & PRECISION TOOLS',
  description:
    'Every vehicle entering Deep Rubbing PB19 is treated using carefully sourced imported detailing chemistry, high-grade polishing pads, rotary and dual-action machine equipment, and ultra-plush microfiber care materials selected purely for surface safety and clarity.',
  highlights: [
    'Imported Paint Correction Compounds & Polishes',
    'Precision Rotary & Dual-Action Polishing Equipment',
    'High-Density Coating Applicators & Plush Microfibers',
    'pH-Balanced Surface Cleaners & Cabin Care Formulations',
  ],
  image: STUDIO_IMAGES.importedProducts,
  imageAlt:
    'Unbranded matte black detailing vials, yellow microfiber towels, applicator pads, and rotary polisher on dark slate',
} as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'why-1',
    title: 'Professional Automotive Detailing',
    detail: 'Structured multi-stage studio procedures tailored to preserve factory clear coats and trim.',
  },
  {
    id: 'why-2',
    title: 'Interior & Exterior Care',
    detail: 'Balanced attention across exterior gloss, glass, wheels, upholstery, carpets, and cabin surfaces.',
  },
  {
    id: 'why-3',
    title: 'Advanced Coating Solutions',
    detail: 'Ceramic, graphene, and paint protection film workflows applied in clean studio bays.',
  },
  {
    id: 'why-4',
    title: 'Paint Enhancement Services',
    detail: 'Targeted rubbing and machine polishing to elevate reflection sharpness and depth.',
  },
  {
    id: 'why-5',
    title: 'Quality-Focused Work',
    detail: 'Unrushed execution prioritizing clean edges, uniform coverage, and crisp final inspection.',
  },
  {
    id: 'why-6',
    title: 'Attention to Every Detail',
    detail: 'From emblems and panel gaps to underbody shields and interior vents—nothing is overlooked.',
  },
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'Ceramic Coating',
  'Graphene Coating',
  'PPF Installation',
  'Rubbing',
  'Steam Wash',
  'Foam Wash',
  'Dry Cleaning',
  'Deep Cleaning',
  'Underbody Coating',
  'Car Detailing',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image?: string;
  technicalVariant?: TechnicalVisualVariant;
  caption: string;
  stageNote: string;
  isStudioReference: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Full-Body Studio Inspection & Lighting Calibration',
    category: 'Car Detailing',
    image: STUDIO_IMAGES.heroSuv,
    caption: 'Overhead linear studio lighting reveals every contour after multi-stage finishing.',
    stageNote: 'Studio Finish · Barnala Bay',
    isStudioReference: true,
  },
  {
    id: 'gal-2',
    title: 'Precision Front Fender PPF Laydown',
    category: 'PPF Installation',
    image: STUDIO_IMAGES.ppf,
    caption: 'Careful wet-application alignment ensuring invisible edges across curved body panels.',
    stageNote: 'Paint Protection Film · Studio Showcase',
    isStudioReference: true,
  },
  {
    id: 'gal-3',
    title: 'Hydrophobic Ceramic Bead Geometry',
    category: 'Ceramic Coating',
    image: STUDIO_IMAGES.ceramic,
    caption: 'Tight contact-angle beading across deep black clear coat after ceramic curing.',
    stageNote: 'Ceramic Coating · Surface Study',
    isStudioReference: true,
  },
  {
    id: 'gal-4',
    title: 'Liquid-Glass Graphene Reflection Depth',
    category: 'Graphene Coating',
    image: STUDIO_IMAGES.graphene,
    caption: 'High-clarity dark panel reflections tuned under controlled studio LED bays.',
    stageNote: 'Graphene Coating · Studio Showcase',
    isStudioReference: true,
  },
  {
    id: 'gal-5',
    title: 'Single-Pass Rotary Paint Correction',
    category: 'Rubbing',
    image: STUDIO_IMAGES.rubbing,
    caption: 'Removing fine haze and micro-marring to restore crisp metallic flake and depth.',
    stageNote: 'Rubbing & Polishing · Workshop',
    isStudioReference: true,
  },
  {
    id: 'gal-6',
    title: 'Imported Formulations & Polishing Arsenal',
    category: 'Car Detailing',
    image: STUDIO_IMAGES.importedProducts,
    caption: 'Dedicated compounds, dual-action machines, and fresh microfibers prepared per vehicle.',
    stageNote: 'Studio Preparation · Care Kit',
    isStudioReference: true,
  },
  {
    id: 'gal-7',
    title: 'Thermal Exterior Steam Decontamination',
    category: 'Steam Wash',
    technicalVariant: 'steam-wash',
    caption: 'High-temperature vapor lift for emblems, trim recesses, and delicate exterior crevices.',
    stageNote: 'Steam Wash · Process Blueprint',
    isStudioReference: true,
  },
  {
    id: 'gal-8',
    title: 'Thick Snow-Foam Pre-Soak Encapsulation',
    category: 'Foam Wash',
    technicalVariant: 'foam-wash',
    caption: 'Lubricated foam blanket lifts road grime gently prior to contact washing.',
    stageNote: 'Foam Wash · Process Blueprint',
    isStudioReference: true,
  },
  {
    id: 'gal-9',
    title: 'Cabin Upholstery & Carpet Dry Cleaning',
    category: 'Dry Cleaning',
    technicalVariant: 'dry-cleaning',
    caption: 'Targeted extraction and fiber conditioning across seats, mats, and fabric trim.',
    stageNote: 'Dry Cleaning · Interior Blueprint',
    isStudioReference: true,
  },
  {
    id: 'gal-10',
    title: 'Complete Cockpit & Dashboard Deep Care',
    category: 'Deep Cleaning',
    technicalVariant: 'deep-cleaning',
    caption: 'Vents, consoles, stitching, and door cards restored to a clean matte factory feel.',
    stageNote: 'Deep Cleaning · Interior Blueprint',
    isStudioReference: true,
  },
  {
    id: 'gal-11',
    title: 'Chassis & Wheel-Well Underbody Shield',
    category: 'Underbody Coating',
    technicalVariant: 'underbody-coating',
    caption: 'Thorough underside wash followed by protective underbody surface coating.',
    stageNote: 'Underbody Coating · Chassis Blueprint',
    isStudioReference: true,
  },
];

export interface ReelShowcaseItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  image: string;
  highlight: string;
}

export const REELS_SHOWCASE: ReelShowcaseItem[] = [
  {
    id: 'reel-1',
    title: 'Studio Lighting Reveal — Gloss Black SUV',
    category: 'Complete Car Detailing',
    duration: '0:28',
    image: STUDIO_IMAGES.heroSuv,
    highlight: 'Final inspection under studio light bars',
  },
  {
    id: 'reel-2',
    title: 'PPF Edge Alignment & Squeegee Pass',
    category: 'PPF Installation',
    duration: '0:34',
    image: STUDIO_IMAGES.ppf,
    highlight: 'Crystal-clear film installation process',
  },
  {
    id: 'reel-3',
    title: 'Water Beading Test on Ceramic Clear Coat',
    category: 'Ceramic Coating',
    duration: '0:22',
    image: STUDIO_IMAGES.ceramic,
    highlight: 'Hydrophobic surface runoff showcase',
  },
  {
    id: 'reel-4',
    title: 'Deep Rotary Polishing & Gloss Restoration',
    category: 'Rubbing & Paint Correction',
    duration: '0:41',
    image: STUDIO_IMAGES.rubbing,
    highlight: 'Swirl removal & mirror finishing',
  },
];

export interface DentingPaintingStage {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export const DENTING_PAINTING_DATA = {
  title: 'DENTING & PAINTING',
  subtitle: 'PRECISION BODYWORK & STUDIO PAINT RESTORATION — BARNALA',
  headline: 'RESTORE FACTORY LINES. RECLAIM SHOWROOM DEPTH.',
  intro:
    'From minor parking dents and bumper scuffs to complete panel restoration and fresh clear-coat refinishing, Deep Rubbing PB19 combines precision bodywork alignment with clean-bay automotive painting and post-paint machine buffing.',
  stages: [
    {
      number: '01',
      title: 'PANEL DENT REMOVAL & ALIGNMENT',
      description:
        'Careful straightening of dented sheet metal, body-line creases, and misaligned doors, fenders, and bonnets.',
      details: [
        'Crease & Impact Dent Straightening',
        'Door, Hood & Fender Gap Alignment',
        'Metal Contour Restoration',
      ],
    },
    {
      number: '02',
      title: 'BUMPER & BODYWORK RESTORATION',
      description:
        'Repairing cracked, scuffed, or displaced front and rear bumpers along with exterior trim brackets.',
      details: [
        'Bumper Crack & Scuff Repair',
        'Bracket & Clip Re-fitting',
        'Trim & Molding Refinishing',
      ],
    },
    {
      number: '03',
      title: 'SURFACE PREPARATION & PRIMER SEALING',
      description:
        'Multi-stage sanding, precision putty leveling, and corrosion-resistant primer coats for a glass-smooth foundation.',
      details: [
        'Multi-Grit Feather Sanding',
        'Precision Surface Leveling',
        'Anti-Corrosion Primer Application',
      ],
    },
    {
      number: '04',
      title: 'COLOR-MATCHED AUTOMOTIVE PAINTING',
      description:
        'Controlled-environment basecoat spraying tuned to match your vehicle’s original shade and metallic flake.',
      details: [
        'Factory Shade Color Matching',
        'Uniform Metallic & Pearl Laydown',
        'Dust-Controlled Spray Environment',
      ],
    },
    {
      number: '05',
      title: 'HIGH-GLOSS CLEAR COAT CURING',
      description:
        'Rich UV-protective clear coat layering engineered for lasting gloss retention and weather resistance.',
      details: [
        'Deep Optical Clear Coat Layering',
        'UV & Weather Shielding',
        'Controlled Curing Process',
      ],
    },
    {
      number: '06',
      title: 'POST-PAINT RUBBING & GLOSS FINISHING',
      description:
        'Signature Deep Rubbing PB19 final wet-sanding, rotary compounding, and mirror polishing so repaired panels blend seamlessly.',
      details: [
        'Orange-Peel Leveling & Wet Sanding',
        'Multi-Stage Machine Polishing',
        'Seamless Panel Blend Inspection',
      ],
    },
  ] as DentingPaintingStage[],
};

export interface HomeServicePackage {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  bookingValue: string;
}

export const HOME_SERVICE_DATA = {
  title: 'HOME SERVICE',
  subtitle: 'DOORSTEP CAR DETAILING & STUDIO PICKUP — BARNALA',
  headline: 'STUDIO-GRADE CARE AT YOUR DOORSTEP.',
  intro:
    'Short on time? Deep Rubbing PB19 brings trained detailing technicians, imported care formulations, and specialized cleaning equipment directly to your home or workplace in Barnala — plus dedicated pickup and drop-off for intensive studio treatments.',
  packages: [
    {
      number: '01',
      title: 'DOORSTEP PREMIUM FOAM WASH',
      description:
        'Safe snow-foam pre-wash, gentle two-bucket exterior wash, alloy cleaning, and spotless microfiber drying right in your driveway.',
      highlights: [
        'pH-Balanced Snow Foam Wash',
        'Wheel, Tire & Fender Cleaning',
        'Streak-Free Glass & Trim Finish',
      ],
      bookingValue: 'Foam Wash',
    },
    {
      number: '02',
      title: 'HOME STEAM WASH & SANITIZATION',
      description:
        'Controlled low-moisture steam cleaning for exterior crevices, door jambs, and interior touchpoints without messy runoff.',
      highlights: [
        'High-Temp Exterior Steam Wash',
        'AC Vent & Cabin Sanitization',
        'Emblem & Panel Gap Detailing',
      ],
      bookingValue: 'Steam Wash',
    },
    {
      number: '03',
      title: 'ON-SITE INTERIOR DRY CLEANING',
      description:
        'Thorough upholstery, seat, and carpet dry cleaning performed cleanly at your home to refresh everyday family and luxury vehicles.',
      highlights: [
        'Seat Fabric & Leather Care',
        'Carpet & Floor Mat Extraction',
        'Headliner & Roof Spot Cleaning',
      ],
      bookingValue: 'Dry Cleaning',
    },
    {
      number: '04',
      title: 'DOORSTEP INTERIOR DEEP CLEANING',
      description:
        'Complete cabin restoration covering dashboards, center consoles, stitching, door cards, and boot spaces at your location.',
      highlights: [
        'Complete Dashboard & Console Care',
        'Deep Seat & Carpet Cleaning',
        'Odor-Free Matte Factory Finish',
      ],
      bookingValue: 'Deep Cleaning',
    },
    {
      number: '05',
      title: 'HOME GLOSS & RUBBING TOUCH-UPS',
      description:
        'Light machine polishing, scuff removal, and protective wax or sealant top-ups for vehicles kept in residential garages.',
      highlights: [
        'Targeted Scuff & Swirl Touch-Up',
        'Gloss Booster Application',
        'Chrome & Exterior Trim Dressing',
      ],
      bookingValue: 'Rubbing',
    },
    {
      number: '06',
      title: 'STUDIO PICKUP & DROP-OFF',
      description:
        'For full PPF, Ceramic Coating, Graphene Coating, Underbody Coating, or Denting & Painting, we arrange convenient pickup from your home and return after studio completion.',
      highlights: [
        'Doorstep Pickup in Barnala',
        'Protected Studio Bay Execution',
        'Safe Return After Final Inspection',
      ],
      bookingValue: 'Home Service',
    },
  ] as HomeServicePackage[],
  steps: [
    {
      step: '01',
      title: 'SHARE LOCATION & SERVICE',
      text: 'Send your Barnala address, car model, and chosen treatment via WhatsApp or call 8284097631.',
    },
    {
      step: '02',
      title: 'SCHEDULE TIME SLOT',
      text: 'Pick a morning or afternoon slot that fits your routine at home or office.',
    },
    {
      step: '03',
      title: 'DOORSTEP CARE OR STUDIO PICKUP',
      text: 'Our detailing specialist completes the work on-site or safely takes your car to our Raikot Road bay.',
    },
  ],
};

export const BOOKING_SERVICE_OPTIONS = [
  'PPF',
  'Ceramic Coating',
  'Graphene Coating',
  'Rubbing',
  'Steam Wash',
  'Foam Wash',
  'Dry Cleaning',
  'Deep Cleaning',
  'Underbody Coating',
  'Denting & Painting',
  'Home Service',
  'Complete Car Detailing',
] as const;
