import { GroomingService, WhyChooseCard, GalleryItem, Testimonial, FAQItem } from './types';

export const SERVICES: GroomingService[] = [
  {
    id: 'full-groom',
    name: 'Full Groom Package',
    description: 'Our signature all-inclusive care experience. Starts with a dual-shampoo warm wash, dynamic massage, and precision breed-standard clip or bespoke scissor styling. Concludes with a full nail-trim, ear wash, and nourishing coat cologne.',
    startingPrice: 450,
    duration: '2 - 3 hrs',
    benefits: ['Full styling & breed cut done by experienced groomers', 'Rejuvenates stressed coats', 'Comprehensive paw & nail health assessment'],
    features: ['Double Suds Warm Bath', 'Custom Breed Styled Cut', 'Blow Dry & Hand Fluffing', 'Ear Cleaning & Plucking', 'Nail Trim & Pad Shave', 'Coat conditioning finishing cologne'],
    icon: 'Scissors',
    category: 'grooming'
  },
  {
    id: 'bath-blow',
    name: 'Bath & Blow Dry',
    description: 'Perfect for between-grooming maintenance or short-haired dogs needing dynamic deshedding and intense cleaning. Uses our luxury hypoallergenic shampoos and dual-motor gentle warm-air blow dryers to restore coat luster.',
    startingPrice: 280,
    duration: '1 - 1.5 hrs',
    benefits: ['Removes loose dirt, dander and old undercoat', 'Combats doggy odors and improves skin hydration', 'Perfect touch-up for clean coats'],
    features: ['Hypoallergenic warm bath', 'Professional high-velocity blow dry', 'Comprehensive comb-out', 'Deodorizing treatment', 'Scented spritz'],
    icon: 'ShowerHead',
    category: 'grooming'
  },
  {
    id: 'nail-trim',
    name: 'Nail Trimming & Grinding',
    description: 'Safe, stress-free nail maintenance. We clip and grind your dog’s paws to avoid split nails and reduce scratching on floors. Quick, easy, and gentle care that prevents posture issues from overgrown nails.',
    startingPrice: 120,
    duration: '15 mins',
    benefits: ['Prevents painful splits and structural floor scratching', 'Promotes correct paw-pad alignment & orthopedic posture', 'Quick "walk-in" style treatment'],
    features: ['Gentle claw clipping', 'Diamond grinder smoothing edge', 'Paw-pad inspection', 'Nourishing paw butter massage'],
    icon: 'Compass',
    category: 'care'
  },
  {
    id: 'ear-cleaning',
    name: 'Ear Hygiene Treatment',
    description: 'A deep, sanitary clean to prevent painful ear canal infections and eliminate wax buildup. Our gentle formula removes wax and moisture, keeping ears clean, hygienic, and smelling fresh.',
    startingPrice: 100,
    duration: '15 mins',
    benefits: ['Reduces bad odors and waxy build-ups', 'Prevents nasty moisture-based yeast & bacterial ear infections', 'Non-invasive, soothing fluid extract wash'],
    features: ['Natural ear canal irrigation', 'Sterile soft wipe & wax removal', 'Excess hair plucking (upon request)', 'Soothe-all botanical drops'],
    icon: 'Sparkles',
    category: 'care'
  },
  {
    id: 'puppy-grooming',
    name: 'Puppy First Grooming',
    description: 'A dedicated, extra-gentle introduction designed for puppies under 6 months. This specialized introductory session focuses on positive reinforcement, introducing puppies to grooming sounds and touch.',
    startingPrice: 320,
    duration: '1 - 1.5 hrs',
    benefits: ['Builds a lifelong positive connection with grooming', 'Extremely slow, calm pace with continuous play rewards', 'Bespoke, gentle, safe, non-scary process'],
    features: ['Mild organic oatmeal bath', 'Very gentle towel or slow blow dry', 'Light paw, face & sanitary trim', 'Ear & nail check', 'Positive reinforcement treats & massage'],
    icon: 'Baby',
    category: 'specialty'
  },
  {
    id: 'de-shedding',
    name: 'De-shedding Treatment',
    description: 'Our intensive treatment for double-coated breeds (like Huskies, Labs, and Shepherds). Utilizes powerful undercoat tools, specialized fur-release conditioners, and high-velocity systems to trap and capture massive shed loads.',
    startingPrice: 400,
    duration: '1.5 - 2.5 hrs',
    benefits: ['Reduces indoor loose hair shed by up to 90%', 'Stimulates healthy natural hair oils and skin breathing', 'Allows airflow underneath dense husky undercoats'],
    features: ['FURminator pre-bath blow-out', 'Fur-release specialty shampoo & soak', 'Intense undercoat raking & carding', 'High-speed dry out of loose follicles', 'Deep comb finishing'],
    icon: 'Wind',
    category: 'care'
  }
];

export const WHY_CHOOSE_US: WhyChooseCard[] = [
  {
    title: 'Experienced Groomers',
    description: 'Our friendly team has over 8 years of styling experience across all major dog breeds and temperaments. We treat every pet like family.',
    iconName: 'Award'
  },
  {
    title: 'Safe & Clean Environment',
    description: 'To ensure a healthy environment, we maintain a state-of-the-art sterile space. All tubs and tables are fully sanitized after every single grooming session.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Gentle Handling Policy',
    description: 'Zero restraints or high-stress techniques. We use soothing music, treats, and plenty of patience to make your dog feel comfortable and safe.',
    iconName: 'HeartHandshake'
  },
  {
    title: 'Convenient Booking',
    description: 'Select your preferred service, dates, and times online or tap our floating WhatsApp button to chat directly with our friendly booking desk.',
    iconName: 'CalendarDays'
  }
];

// Let's declare our 10 high-quality gallery items representing small dogs, large dogs, puppies, and before/after.
// We'll also mix in our generated Samoyed and beautiful Unsplash dog assets!
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=800&auto=format&fit=crop',
    alt: 'Happy fully-groomed Golden Retriever',
    category: 'large',
    title: 'Golden Retriever Polish',
    description: 'Fritz showing off his soft, de-shedded golden coat that is soft and shiny.'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop',
    alt: 'Tiny poodle puppy getting a blow dry',
    category: 'puppy',
    title: 'Teddy Poodle Haircut',
    description: 'Archie, a 4-month-old toy poodle, looking incredibly warm and fluffy.'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=800&auto=format&fit=crop',
    alt: 'Small dog with stylish clip looking clean',
    category: 'small',
    title: 'Maltese Teddy Bear Style',
    description: 'Lola looking tidy and safe with our signature round facial teddy-cut.'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800&auto=format&fit=crop',
    alt: 'Frenchie enjoying warm bubble bath',
    category: 'small',
    title: 'Frenchie Spa Bath',
    description: 'Hugo enjoying a luxury lavender-infused hot towel bath that is calming.'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop',
    alt: 'Pomeranian freshly hand-scissored',
    category: 'small',
    title: 'Pomeranian Undercoat Care',
    description: 'Coco looking round and perfectly fluffed after a de-shedding treatment.'
  },
  {
    id: 'gal-6',
    url: 'https://images.unsplash.com/photo-1608096299210-db7e38487075?q=80&w=800&auto=format&fit=crop',
    alt: 'Groomer trimming a small white dog',
    category: 'breed',
    title: 'Precision Hand-scissoring',
    description: 'Styling a adorable Bichon Frise with modern aesthetic contours.'
  },
  {
    id: 'gal-7',
    url: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=800&auto=format&fit=crop',
    alt: 'Goldendoodle happily sitting after clip',
    category: 'large',
    title: 'Goldendoodle Styling',
    description: 'Simba after a full clip package. He has uniform soft curls.'
  },
  {
    id: 'gal-8',
    url: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=800&auto=format&fit=crop',
    alt: 'Groomed happy border collie',
    category: 'large',
    title: 'Border Collie De-shed',
    description: 'Bailey looking sharp and healthy following our advanced undercoat rake.'
  },
  {
    id: 'gal-9',
    url: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=800&auto=format&fit=crop',
    alt: 'Leo the goldendoodle soapy wet before wash and fluffy clean trimmed after styling',
    category: 'transformation',
    title: 'Amazing Goldendoodle Makeover',
    description: 'See the before-after magic. Swipe or slide to reveal how a luxury bath and blow-dry completely restores the fluffy coat of the same goldendoodle puppy!',
    beforeUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop',
    afterUrl: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-10',
    url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop',
    alt: 'Elegant Cocker Spaniel showing breed profile',
    category: 'breed',
    title: 'Cocker Spaniel Feathering',
    description: 'Winston showcasing classic breed-standard soft ear styling and leg feathering.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Peterson',
    dogName: 'Oliver',
    dogBreed: 'Bichon Frise',
    rating: 5,
    review: ' Oliver used to tremble whenever we entered other grooming salons, but the team at Paws & Bubbles is incredibly patience, warm, and gentle. Oliver has been going there for two years now, and he bounds through their front doors tails wagging. He always comes home looking and smelling fabulous!',
    date: '14 May 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?graphics=avatar&w=120&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Michael Ntshidi',
    dogName: 'Rocky',
    dogBreed: 'German Shepherd',
    rating: 5,
    review: 'As an active large dog, Rocky sheds constantly. Paws & Bubbles did their De-shedding Treatment on him, and I cannot believe the difference. Our couches are finally hair-free, and his double coat looks healthy and breathes perfectly. Prompt, friendly, and clean service in Southern Suburbs!',
    date: '3 June 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?graphics=avatar&w=120&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    name: 'Liezel van der Merwe',
    dogName: 'Bella',
    dogBreed: 'Pomeranian Cross',
    rating: 5,
    review: 'Bella had some severe matting behind her ears that I was terrified other groomers would just shave off, but Liezel and the team took hours carefully teasing the mats out, keeping Bella completely calm. Simply the most trustworthy, compassionate, and skilled groomers in Cape Town.',
    date: '18 June 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?graphics=avatar&w=120&auto=format&fit=crop'
  },
  {
    id: 'test-4',
    name: 'Devon Smith',
    dogName: 'Pip',
    dogBreed: 'Cavalier King Charles',
    rating: 5,
    review: 'We took our Pip there for his very first Puppy Grooming session last week. I was so impressed with their positive reinforcement - they let Pip snort the hair dryer, gave him high-quality treats, and set a super slow, baby pace. Pip had a absolute blast! Highly recommended.',
    date: '20 June 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?graphics=avatar&w=120&auto=format&fit=crop'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How often should my dog be groomed?',
    answer: 'Most dog breeds benefit from professional grooming every 4 to 8 weeks. Breeds with long, fast-growing coats (like Poodles, Shih Tzus, and doodles) require styling every 4-6 weeks to prevent painful tangles and mats. For short-haired breeds, a Bath & Blow Dry every 8-12 weeks is ideal to remove dead undercoat hair and keep skin healthy.',
    category: 'general'
  },
  {
    question: 'Do you groom young puppies or older senior dogs?',
    answer: 'Absolutely! For puppies under 6 months, we offer our specialized "Puppy First Grooming" which is a slow introduction focusing on positive associations, gentle sounds, and soft handling. For seniors, we adjust our station heights, use therapeutic orthopedic padding, keep sessions shorter, and prioritize absolute comfort over styling perfection.',
    category: 'services'
  },
  {
    question: 'How long does a grooming session typically take?',
    answer: 'A standard Full Groom Package usually takes between 2 to 3 hours, depending on your dog’s breed size, coat condition, and cooperativeness. Bath & Blow Dry sessions take about 1 to 1.5 hours. We will send you an automated WhatsApp notification the minute your furry family member is ready-to-snuggle so they do not have to wait in the salon.',
    category: 'general'
  },
  {
    question: 'What vaccinations are required to book?',
    answer: 'To protect all dogs in our care, we work on strict animal safety regulations. You must show proof of up-to-date vaccinations—specifically Rabies and the core DHLPP (Distemper, Hepatitis, Leptospirosis, Parvovirus, Parainfluenza). We also highly recommend Kennel Cough (Bordetella) immunizations.',
    category: 'health-safety'
  },
  {
    question: 'Do you use restraints or sedation?',
    answer: 'Absolutely not. We have a strict "no sedation, zero force" handling policy. We rely outer-most on gentle vocal cues, calming aromatherapy (lavender), stress-free breaks, and treats to help dogs relax. If a dog is highly anxious, we move at their pace and may suggest a series of express touch-up sessions to build up trust.',
    category: 'health-safety'
  },
  {
    question: 'What happens if my dog has thick mats or tangles?',
    answer: 'We try our best to gently demat coats using luxury protein-detangle sprays and specialty brushes. However, if mats are tight and sit too close to the skin, pulling them is highly painful and dangerous for the dog. In those extreme cases, we putting pet comfort first and will consult you before clipping the matted section short.',
    category: 'services'
  }
];
