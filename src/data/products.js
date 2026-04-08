import laundryLiquid from '../assets/images/products/washingmachine.jpeg';
import washing1 from '../assets/images/products/washing1.jpeg';
import washing2 from '../assets/images/products/washing3.jpeg';
import floorCleaner from '../assets/images/products/floorcleaner1.jpeg';
import floorCleaner1 from '../assets/images/products/floorcleaner.jpeg';
import washing3 from '../assets/images/products/washing3.jpeg';
import tolite from '../assets/images/products/tolite.jpeg';
import tolite1 from '../assets/images/products/totile1.png';
import handwash from '../assets/images/products/handwash.png';
import handwash1 from '../assets/images/products/handwash1.png';
import handwash2 from '../assets/images/products/handwash2.png';

export const products = [
  { 
    id: 1, 
    name: "Dexolt Premium Washing Liquid", 
    category: "washing", 
    price: 129, 
    description: "Ultra-concentrated formula with advanced stain removal technology", 
    icon: "🧺",
    imageUrl: laundryLiquid,
    inStock: true 
  },
  { 
    id: 2, 
    name: "Dexolt Premium Washing Liquid 5l", 
    category: "washing", 
    price: 499, 
    description: "Long-lasting freshness with natural lavender fragrance", 
    icon: "🌸",
    imageUrl: washing1,
    inStock: true 
  },
  { 
    id: 3, 
    name: "Dexolt Floor Cleaner 5l", 
    category: "floor", 
    price: 499, 
    description: "Long-lasting freshness with natural Jasmine fragrances", 
    icon: "✨",
    imageUrl: washing2,
    inStock: true 
  },
  { 
    id: 4, 
    name: "Dexolt Floor Cleaner Lavender", 
    category: "floor", 
    price:119 , 
    description: "Kills 99.9% germs with refreshing eucalyptus scent, with natural lavender fragrance ", 
    icon: "🧹",
    imageUrl: floorCleaner,
    inStock: true 
  },
  { 
    id: 5, 
    name: "Dexolt  Floor Cleaner Jasmine", 
    category: "floor", 
    price: 119, 
    description: "Kills 99.9% germs with refreshing eucalyptus scent, with natural jasmine fragrance ", 
    icon: "🪵",
    imageUrl: floorCleaner1,
    inStock: true 
  },
  { 
    id: 6, 
    name: "Dexolt Tile & Grout Cleaner", 
    category: "floor", 
    price: 119, 
    description: "Deep cleaning action for tiles and grout lines", 
    icon: "🪨",
    imageUrl: washing3,
    inStock: true 
  },
  { 
    id: 7, 
    name: "Dexolt Toilet Cleaner", 
    category: "toilet", 
    price: 120, 
    description: "Thick gel formula removes limescale and stains", 
    icon: "🚽",
    imageUrl: tolite,
    inStock: true 
  },
  { 
    id: 8, 
    name: "Dexolt toilte Cleaner", 
    category: "toilet", 
    price: 120, 
    description: "Commercial grade urinal cleaner and deodorizer", 
    icon: "🧼",
    imageUrl: tolite1,
    inStock: true 
  },
  { 
    id: 10, 
    name: "Dexolt Luxury Hand Wash", 
    category: "handwash", 
    price: 149, 
    description: "Moisturizing hand wash with vitamin E", 
    icon: "🧴",
    imageUrl: handwash,
    inStock: true 
  },
  { 
    id: 11, 
    name: "Dexolt Aloe Vera Hand Wash", 
    category: "handwash", 
    price: 169, 
    description: "Natural aloe vera extract for gentle cleansing", 
    icon: "🌿",
    imageUrl: handwash1,
    inStock: true 
  },
  { 
    id: 12, 
    name: "Dexolt Antibacterial Hand Wash", 
    category: "handwash", 
    price: 159, 
    description: "Kills 99.9% germs with antibacterial protection", 
    icon: "🛡️",
    imageUrl: handwash2,
    inStock: true 
  },
  
];

export const categories = [
  { id: 'all', name: 'All Products', icon: '🎯', color: '#ff6b6b' },
  { id: 'washing', name: 'Washing Liquids', icon: '🧺', color: '#c850c0' },
  { id: 'floor', name: 'Floor Cleaners', icon: '🧹', color: '#ff9a9e' },
  { id: 'toilet', name: 'Toilet Cleaners', icon: '🚽', color: '#a18cd1' },
  { id: 'handwash', name: 'Hand Wash', icon: '🧴', color: '#fbc2eb' },
  { id: 'dishwasher', name: 'Dishwashers', icon: '🍽️', color: '#ff6b6b' }
];