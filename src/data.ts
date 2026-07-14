import { HairProduct, HairCategory, Testimonial, FAQItem, InstagramPost } from "./types";

const luxuryStraightHair = "/images/luxury_straight_hair_display_1784053181034.jpg";
const luxuryDeepWave = "/images/luxury_deep_wave_bundles_1784053195228.jpg";
const luxuryBobWig = "/images/luxury_bob_wig_stand_1784053213257.jpg";
const luxuryLaceFrontal = "/images/luxury_wig_lace_frontal_1784053226477.jpg";

export const CATEGORIES: HairCategory[] = [
  {
    id: "bone-straight",
    name: "Bone Straight",
    image: luxuryStraightHair,
    itemCount: 12,
  },
  {
    id: "deep-wave",
    name: "Deep Wave",
    image: luxuryDeepWave,
    itemCount: 8,
  },
  {
    id: "water-wave",
    name: "Water Wave",
    image: luxuryDeepWave,
    itemCount: 6,
  },
  {
    id: "curly",
    name: "Curly",
    image: luxuryDeepWave,
    itemCount: 14,
  },
  {
    id: "jerry-curl",
    name: "Jerry Curl",
    image: luxuryDeepWave,
    itemCount: 5,
  },
  {
    id: "bob-wig",
    name: "Bob Wig",
    image: luxuryBobWig,
    itemCount: 9,
  },
  {
    id: "pixie-wig",
    name: "Pixie Wig",
    image: luxuryBobWig,
    itemCount: 4,
  },
  {
    id: "frontal-wig",
    name: "Frontal Wig",
    image: luxuryLaceFrontal,
    itemCount: 18,
  },
  {
    id: "closure-wig",
    name: "Closure Wig",
    image: luxuryLaceFrontal,
    itemCount: 15,
  },
  {
    id: "luxury-collection",
    name: "Luxury Collection",
    image: luxuryStraightHair,
    itemCount: 10,
  },
];

export const PRODUCTS: HairProduct[] = [
  {
    id: "p1",
    name: "Aurora Double Drawn Bone Straight Wig",
    category: "Bone Straight",
    texture: "Straight",
    length: 24,
    density: "250%",
    color: "Natural Black",
    price: 380000,
    rating: 4.9,
    reviewsCount: 124,
    image: luxuryStraightHair,
    description: "Our signature double-drawn bone straight wig offers unparalleled fullness from roots to tips. Sourced from single-donor raw human hair, it can be bleached, dyed, and styled seamlessly.",
    isNew: true,
    isBestSeller: true,
    isLuxury: true,
    availability: "In Stock",
  },
  {
    id: "p2",
    name: "Lagos Queen Luxury Deep Wave Frontal",
    category: "Deep Wave",
    texture: "Deep Wave",
    length: 28,
    density: "250%",
    color: "Natural Black",
    price: 420000,
    rating: 4.8,
    reviewsCount: 98,
    image: luxuryDeepWave,
    description: "Voluminous, juicy, and extremely glamorous deep waves. Perfect for that beachy bounce or red-carpet look. Equipped with high-definition transparent lace for an invisible hairline melt.",
    isTrending: true,
    isLuxury: true,
    availability: "In Stock",
  },
  {
    id: "p3",
    name: "Elegance Honey Blonde Piano Bob",
    category: "Bob Wig",
    texture: "Straight",
    length: 12,
    density: "180%",
    color: "Piano Highlight",
    price: 185000,
    rating: 4.7,
    reviewsCount: 64,
    image: luxuryBobWig,
    description: "Sleek and classy asymmetrical bob wig featuring stunning honey blonde highlights. Pre-plucked with baby hairs, ready to wear straight out of the box.",
    isBestSeller: true,
    availability: "Low Stock",
  },
  {
    id: "p4",
    name: "Signature Pixie Cut Closure Wig",
    category: "Pixie Wig",
    texture: "Curly",
    length: 8,
    density: "180%",
    color: "Natural Black",
    price: 130000,
    rating: 4.9,
    reviewsCount: 42,
    image: luxuryBobWig,
    description: "A sassy, timeless short pixie wig. Low maintenance, ultra-lightweight, and designed with breathable cap materials for maximum daily comfort.",
    isNew: true,
    availability: "In Stock",
  },
  {
    id: "p5",
    name: "Goddess Water Wave HD Lace Frontal Wig",
    category: "Water Wave",
    texture: "Water Wave",
    length: 30,
    density: "250%",
    color: "Natural Black",
    price: 495000,
    rating: 5.0,
    reviewsCount: 79,
    image: luxuryLaceFrontal,
    description: "Turn heads with 30 inches of jaw-dropping water waves. Extremely full, lightweight HD lace that melts flawlessly into any skin tone, ensuring a natural part.",
    isTrending: true,
    isLuxury: true,
    availability: "In Stock",
  },
  {
    id: "p6",
    name: "Burgundy Velvet Body Wave Bundle Deal",
    category: "Luxury Collection",
    texture: "Curly",
    length: 22,
    density: "250%",
    color: "Burgundy",
    price: 310000,
    rating: 4.6,
    reviewsCount: 33,
    image: luxuryDeepWave,
    description: "Vibrant, premium dyed burgundy body waves. Features full cuticles aligned in one direction, ensuring zero tangles and minimal shedding.",
    isNew: true,
    availability: "Out of Stock",
  },
  {
    id: "p7",
    name: "Coil Curl Luxe 13x6 Frontal Wig",
    category: "Curly",
    texture: "Jerry Curly",
    length: 20,
    density: "250%",
    color: "Natural Black",
    price: 295000,
    rating: 4.9,
    reviewsCount: 81,
    image: luxuryLaceFrontal,
    description: "Deep, defined coils that mimic natural type 4 curls with high gloss and elasticity. Deep part 13x6 lace allows versatile parting and high ponytails.",
    isBestSeller: true,
    availability: "In Stock",
  },
  {
    id: "p8",
    name: "Imperial Double Drawn Straight Closure Wig",
    category: "Bone Straight",
    texture: "Straight",
    length: 18,
    density: "180%",
    color: "Natural Black",
    price: 240000,
    rating: 4.8,
    reviewsCount: 110,
    image: luxuryStraightHair,
    description: "The classic daily executive look. Super straight, high-density raw donor hair with an ultra-flat 5x5 HD lace closure for easy glueless installations.",
    isTrending: true,
    availability: "In Stock",
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Chioma Adebayo",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    review: "I have had my Queens Hair place Bone Straight wig for three years, and it still shines and swings like a brand-new install! The hair is incredibly silky and has absolutely zero tangling. The HD lace melted into my skin like absolute magic. Worth every single Naira!",
    location: "Lekki Phase 2, Lagos",
    hairStyle: "Aurora Bone Straight 24\"",
  },
  {
    id: "t2",
    name: "Funmi Olayinka",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    review: "The Lagos Queen Deep Wave is a head turner! I wore it to a wedding and got over fifty compliments. The density is perfect, super full from roots to tips. Customer service was also top-notch, delivery was prompt, and the packaging smelled amazing.",
    location: "Abuja, FCT",
    hairStyle: "Lagos Queen Deep Wave 28\"",
  },
  {
    id: "t3",
    name: "Amara Nwachukwu",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
    review: "As a busy professional, the glueless Bob Wig is my absolute lifesaver. It takes less than two minutes to install, lies incredibly flat, and looks extremely sleek. Highly recommend Queens Hair place to anyone looking for premium, reliable quality.",
    location: "Port Harcourt",
    hairStyle: "Honey Blonde Piano Bob 12\"",
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is your hair 100% human hair and single-donor?",
    answer: "Yes, all Queens Hair place products are crafted from 100% raw human hair sourced from single donors. This ensures that the cuticles remain aligned in the same direction, reducing tangling and shedding to an absolute minimum.",
  },
  {
    id: "faq-2",
    question: "Can I bleach, dye, or apply high heat to the hair?",
    answer: "Absolutely! Since our hair is premium unprocessed raw hair, it can easily bleach up to 613 blonde, take vivid custom dyes, and handle high heat styling tools. We recommend using a high-quality heat protectant and consulting a professional colorist for bleaching.",
  },
  {
    id: "faq-3",
    question: "Do you offer nationwide and international delivery?",
    answer: "Yes, we offer secure nationwide delivery within Nigeria (same-day or next-day within Lagos, and 2-4 business days for other states) as well as DHL express shipping worldwide to the US, UK, Canada, and other international destinations.",
  },
  {
    id: "faq-4",
    question: "What is your return and exchange policy?",
    answer: "We stand behind our quality. We offer exchanges or refunds within 7 days of purchase, provided that the wig or bundles remain in their original condition, the lace is uncut, and the security seal is not broken.",
  },
  {
    id: "faq-5",
    question: "How long does a Queens Hair place wig typically last?",
    answer: "With proper care, our double-drawn wigs and premium bundles can last between 3 to 5 years. We provide a complimentary luxury satin storage bag and hair care guide with every order to help preserve your investment."
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig1",
    imageUrl: luxuryStraightHair,
    likes: "1,245",
    comments: "84",
    caption: "The ultimate bone straight swing. Aurora 24 inches on our gorgeous muse. ✨ #QueensHairPlace #LagosHair #BoneStraight"
  },
  {
    id: "ig2",
    imageUrl: luxuryDeepWave,
    likes: "892",
    comments: "41",
    caption: "Juicy deep waves hitting just right. Perfect for the beach season. 🌊 #DeepWaveWig #LuxeHair #QueensHairPlace"
  },
  {
    id: "ig3",
    imageUrl: luxuryLaceFrontal,
    likes: "1,520",
    comments: "99",
    caption: "Melt of the century! Check that HD lace disappear into the skin. Unplucked, styled to perfection. 💁‍♀️ #QueensHairPlace"
  },
  {
    id: "ig4",
    imageUrl: luxuryBobWig,
    likes: "1,034",
    comments: "56",
    caption: "Bob season is every season. Get our 12 inch Highlight bob and rule your meetings! 💼✨ #QueensHairPlaceMuses"
  }
];
