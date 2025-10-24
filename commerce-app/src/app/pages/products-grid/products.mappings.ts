export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  category: string;
}

export const PRODUCTS: Product[] = [
  // 🏠 Home & Kitchen
  {
    id: 'prod-001',
    name: 'Bamboo Serving Board Set',
    description:
      'Eco-friendly bamboo serving board perfect for cheese, snacks, and charcuterie spreads.',
    price: 349.99,
    imageUrl:
      'https://images.unsplash.com/photo-1686500339793-446d77752da6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.7,
    reviewCount: 84,
    inStock: true,
    category: 'kitchen',
  },
  {
    id: 'prod-002',
    name: 'Glass French Press Coffee Maker',
    description:
      'Heat-resistant borosilicate glass French press with stainless steel filter for rich, smooth coffee.',
    price: 499.99,
    imageUrl:
      'https://images.unsplash.com/photo-1598639298075-9f62f1fc5463?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1168',
    rating: 4.5,
    reviewCount: 203,
    inStock: true,
    category: 'kitchen',
  },
  {
    id: 'prod-003',
    name: 'Smart LED Light Bulb',
    description: 'Wi-Fi enabled color-changing LED bulb compatible with Alexa and Google Home.',
    price: 259.99,
    imageUrl:
      'https://images.unsplash.com/photo-1603433512080-cb414f2cd43f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
    rating: 4.3,
    reviewCount: 312,
    inStock: true,
    category: 'home',
  },
  {
    id: 'prod-004',
    name: 'Ceramic Plant Pot Set',
    description:
      'Minimalist ceramic planters with drainage holes — perfect for small indoor plants and succulents.',
    price: 299.0,
    imageUrl:
      'https://images.unsplash.com/photo-1730818705543-db44a62fd4f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=765',
    rating: 4.8,
    reviewCount: 94,
    inStock: true,
    category: 'home',
  },
  {
    id: 'prod-005',
    name: 'Aromatherapy Essential Oil Diffuser',
    description:
      'Quiet ultrasonic diffuser with adjustable mist and LED lights for relaxation and sleep.',
    price: 449.99,
    imageUrl:
      'https://images.unsplash.com/photo-1605671507162-43e526ef6f97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2069',
    rating: 4.6,
    reviewCount: 150,
    inStock: true,
    category: 'wellness',
  },

  // 💻 Tech & Electronics
  {
    id: 'prod-006',
    name: 'Bluetooth Portable Speaker',
    description:
      'Compact wireless speaker with deep bass and 10-hour battery life — waterproof design.',
    price: 899.0,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?fit=crop&w=600',
    rating: 4.4,
    reviewCount: 207,
    inStock: true,
    category: 'electronics',
  },
  {
    id: 'prod-007',
    name: '4K Ultra HD Smart TV 50-inch',
    description: 'Crisp visuals, voice control, and all your favorite streaming apps built-in.',
    price: 6999.0,
    imageUrl:
      'https://images.unsplash.com/photo-1757774636742-0a5dc7e5c07a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    rating: 4.7,
    reviewCount: 382,
    inStock: true,
    category: 'electronics',
  },
  {
    id: 'prod-008',
    name: 'Ergonomic Wireless Mouse',
    description: 'Sleek, rechargeable mouse with silent clicks and adjustable DPI sensitivity.',
    price: 299.99,
    imageUrl:
      'https://images.unsplash.com/photo-1755373255602-c030aac3bc69?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    rating: 4.3,
    reviewCount: 115,
    inStock: true,
    category: 'office',
  },
  {
    id: 'prod-009',
    name: 'Mechanical Gaming Keyboard RGB',
    description: 'Backlit mechanical keyboard with customizable keys and anti-ghosting design.',
    price: 999.0,
    imageUrl: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?fit=crop&w=600',
    rating: 4.6,
    reviewCount: 273,
    inStock: true,
    category: 'gaming',
  },
  {
    id: 'prod-010',
    name: 'Noise Cancelling Over-Ear Headphones',
    description: 'Premium sound with active noise cancellation and 30-hour playback time.',
    price: 1499.0,
    imageUrl:
      'https://images.unsplash.com/photo-1669480380822-5e72ece8ffcc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    rating: 4.8,
    reviewCount: 421,
    inStock: true,
    category: 'electronics',
  },

  // 👕 Fashion & Accessories
  {
    id: 'prod-011',
    name: 'Classic White Sneakers',
    description: 'Timeless design with cushioned soles — fits with any outfit.',
    price: 899.0,
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?fit=crop&w=600',
    rating: 4.7,
    reviewCount: 501,
    inStock: true,
    category: 'fashion',
  },
  {
    id: 'prod-012',
    name: 'Men’s Minimalist Wrist Watch',
    description: 'Stainless steel minimalist analog watch with leather strap.',
    price: 1399.0,
    imageUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?fit=crop&w=600',
    rating: 4.6,
    reviewCount: 212,
    inStock: true,
    category: 'fashion',
  },
  {
    id: 'prod-013',
    name: 'Cotton Oversized Hoodie',
    description:
      'Soft, warm, and unisex hoodie with front pocket — perfect for lounging or travel.',
    price: 499.0,
    imageUrl:
      'https://images.unsplash.com/photo-1674695662162-cc9cdf494e88?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987',
    rating: 4.4,
    reviewCount: 144,
    inStock: true,
    category: 'apparel',
  },
  {
    id: 'prod-014',
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather bag with adjustable strap and multiple compartments.',
    price: 999.0,
    imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?fit=crop&w=600',
    rating: 4.5,
    reviewCount: 130,
    inStock: true,
    category: 'accessories',
  },
  {
    id: 'prod-015',
    name: 'Slim Fit Chinos',
    description: 'Stylish and breathable chinos, ideal for casual or semi-formal outfits.',
    price: 699.0,
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?fit=crop&w=600',
    rating: 4.2,
    reviewCount: 88,
    inStock: true,
    category: 'fashion',
  },

  // 🧴 Beauty & Personal Care
  {
    id: 'prod-016',
    name: 'Hydrating Facial Serum',
    description: 'Vitamin C and hyaluronic acid serum for glowing, hydrated skin.',
    price: 249.99,
    imageUrl:
      'https://images.unsplash.com/photo-1668025757022-a75458371576?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032',
    rating: 4.8,
    reviewCount: 312,
    inStock: true,
    category: 'beauty',
  },
  {
    id: 'prod-017',
    name: 'Organic Shampoo Bar',
    description: 'Sulfate-free, eco-friendly shampoo bar made with natural oils and herbs.',
    price: 129.99,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1661333471093-e4b69add3ad0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171',
    rating: 4.5,
    reviewCount: 87,
    inStock: true,
    category: 'personal_care',
  },
  {
    id: 'prod-018',
    name: 'Electric Toothbrush Set',
    description: 'Rechargeable toothbrush with 5 cleaning modes and timer for oral care.',
    price: 599.0,
    imageUrl:
      'https://images.unsplash.com/photo-1559671216-bda69517c47f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1160',
    rating: 4.4,
    reviewCount: 119,
    inStock: true,
    category: 'personal_care',
  },
  {
    id: 'prod-019',
    name: 'Scented Soy Candle',
    description: 'Hand-poured candles made with natural soy wax and essential oils.',
    price: 349.99,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1736517212441-dbd74c375caa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.6,
    reviewCount: 97,
    inStock: true,
    category: 'home',
  },
  {
    id: 'prod-020',
    name: 'Hair Dryer with Diffuser',
    description: 'Ionic technology hair dryer with adjustable heat and cool shot function.',
    price: 899.99,
    imageUrl:
      'https://images.unsplash.com/photo-1755247339969-82685c3dc761?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=928',
    rating: 4.3,
    reviewCount: 64,
    inStock: true,
    category: 'beauty',
  },

  // 🏕️ Outdoor & Travel
  {
    id: 'prod-021',
    name: 'Camping Tent for 4 People',
    description: 'Durable waterproof tent with easy setup and good ventilation.',
    price: 1799.0,
    imageUrl: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?fit=crop&w=600',
    rating: 4.7,
    reviewCount: 76,
    inStock: true,
    category: 'outdoor',
  },
  {
    id: 'prod-022',
    name: 'Travel Backpack 40L',
    description: 'Lightweight, water-resistant travel backpack with laptop compartment.',
    price: 1099.0,
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?fit=crop&w=600',
    rating: 4.8,
    reviewCount: 231,
    inStock: true,
    category: 'travel',
  },
  {
    id: 'prod-023',
    name: 'Insulated Stainless Steel Bottle',
    description: 'Keeps drinks hot or cold for up to 12 hours. BPA-free and eco-friendly.',
    price: 249.0,
    imageUrl:
      'https://images.unsplash.com/photo-1664714628878-9d2aa898b9e3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032',
    rating: 4.9,
    reviewCount: 158,
    inStock: true,
    category: 'outdoor',
  },
  {
    id: 'prod-024',
    name: 'Compact Binoculars 12x',
    description: 'Waterproof binoculars ideal for travel, hiking, and birdwatching.',
    price: 749.99,
    imageUrl:
      'https://images.unsplash.com/photo-1585704169980-631b4c9fa640?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.5,
    reviewCount: 73,
    inStock: true,
    category: 'travel',
  },
  {
    id: 'prod-025',
    name: 'Solar Power Bank 20,000mAh',
    description: 'Portable solar charger with dual USB outputs and built-in flashlight.',
    price: 599.0,
    imageUrl:
      'https://images.unsplash.com/photo-1540698868789-1d58f90db386?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032',
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    category: 'tech',
  },

  // 🧸 Kids & Lifestyle
  {
    id: 'prod-026',
    name: 'Wooden Building Block Set',
    description: 'Colorful 60-piece wooden building blocks for creative play and learning.',
    price: 299.99,
    imageUrl:
      'https://images.unsplash.com/photo-1750574140529-cb0f2c699553?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.8,
    reviewCount: 67,
    inStock: true,
    category: 'toys',
  },
  {
    id: 'prod-027',
    name: 'Plush Teddy Bear 30cm',
    description: 'Soft, huggable teddy bear — perfect gift for kids or loved ones.',
    price: 199.99,
    imageUrl:
      'https://images.unsplash.com/photo-1748399998178-b95d91df385a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    category: 'toys',
  },
  {
    id: 'prod-028',
    name: 'Children’s Storybook Collection',
    description: 'A 5-book bedtime story set featuring classic fairy tales and adventures.',
    price: 499.0,
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?fit=crop&w=600',
    rating: 4.7,
    reviewCount: 61,
    inStock: true,
    category: 'books',
  },
  {
    id: 'prod-029',
    name: 'Baby Swaddle Blanket Set',
    description: 'Soft cotton muslin blankets, breathable and perfect for newborns.',
    price: 299.99,
    imageUrl:
      'https://images.unsplash.com/photo-1661621320487-a4998bdc12ed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.8,
    reviewCount: 47,
    inStock: true,
    category: 'baby',
  },
  {
    id: 'prod-030',
    name: 'Educational Puzzle Board',
    description: 'Colorful wooden alphabet puzzle that helps kids learn letters and shapes.',
    price: 179.99,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1663127718472-6d19c42df405?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176',
    rating: 4.9,
    reviewCount: 92,
    inStock: true,
    category: 'kids',
  },

  // 🪑 Furniture & Décor
  {
    id: 'prod-031',
    name: 'Modern Lounge Chair',
    description:
      'Ergonomic design with soft linen upholstery — adds style and comfort to any space.',
    price: 2299.0,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1681487141625-477125e474fa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.6,
    reviewCount: 58,
    inStock: true,
    category: 'furniture',
  },
  {
    id: 'prod-032',
    name: 'Wooden Side Table',
    description: 'Solid oak bedside table with storage shelf and natural finish.',
    price: 999.0,
    imageUrl:
      'https://images.unsplash.com/photo-1732575966442-b2d665c080d2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.5,
    reviewCount: 41,
    inStock: true,
    category: 'furniture',
  },
  {
    id: 'prod-033',
    name: 'LED Floor Lamp',
    description: 'Adjustable floor lamp with soft ambient lighting, perfect for reading or décor.',
    price: 749.0,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1704686580119-0ddc24e51b44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.3,
    reviewCount: 63,
    inStock: true,
    category: 'home',
  },
  {
    id: 'prod-034',
    name: 'Wall Art Canvas – Abstract',
    description: 'Large abstract wall art on canvas, ready to hang in any room.',
    price: 699.0,
    imageUrl: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?fit=crop&w=600',
    rating: 4.8,
    reviewCount: 82,
    inStock: true,
    category: 'art',
  },
  {
    id: 'prod-035',
    name: 'Decorative Throw Pillow Set',
    description: 'Set of 2 soft decorative cushions with removable covers.',
    price: 399.99,
    imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?fit=crop&w=600',
    rating: 4.7,
    reviewCount: 54,
    inStock: true,
    category: 'Home',
  },

  // 🍳 Kitchen Appliances
  {
    id: 'prod-036',
    name: 'Compact Air Fryer 3L',
    description: 'Healthy frying with 85% less oil — compact size for modern kitchens.',
    price: 1299.0,
    imageUrl:
      'https://images.unsplash.com/photo-1709432767122-d3cb5326911a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171',
    rating: 4.6,
    reviewCount: 194,
    inStock: true,
    category: 'appliances',
  },
  {
    id: 'prod-037',
    name: 'Automatic Espresso Machine',
    description: 'One-touch coffee maker with milk frother and multiple brew settings.',
    price: 3999.0,
    imageUrl:
      'https://images.unsplash.com/photo-1637029765108-b2eec167fc83?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880',
    rating: 4.9,
    reviewCount: 341,
    inStock: true,
    category: 'appliances',
  },
  {
    id: 'prod-038',
    name: 'Stainless Steel Cookware Set',
    description: '10-piece premium stainless steel set for professional cooking results.',
    price: 2299.0,
    imageUrl:
      'https://images.unsplash.com/photo-1646318895419-efa88b958218?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.5,
    reviewCount: 178,
    inStock: true,
    category: 'cookware',
  },
  {
    id: 'prod-039',
    name: 'Electric Kettle with LED Indicator',
    description: 'Quick-boil electric kettle with automatic shut-off and LED light display.',
    price: 599.99,
    imageUrl:
      'https://images.unsplash.com/photo-1745850641833-40362fbb93fb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.4,
    reviewCount: 121,
    inStock: true,
    category: 'appliances',
  },
  {
    id: 'prod-040',
    name: 'Smart Kitchen Scale',
    description: 'Bluetooth food scale for precise ingredient measurements and tracking.',
    price: 449.99,
    imageUrl:
      'https://images.unsplash.com/photo-1640270287737-42c9a15db98f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1137',
    rating: 4.3,
    reviewCount: 88,
    inStock: true,
    category: 'kitchen',
  },

  // 🏋️ Fitness & Health
  {
    id: 'prod-041',
    name: 'Yoga Mat with Carry Strap',
    description: 'Non-slip, eco-friendly yoga mat ideal for all workout types.',
    price: 399.99,
    imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?fit=crop&w=600',
    rating: 4.8,
    reviewCount: 132,
    inStock: true,
    category: 'fitness',
  },
  {
    id: 'prod-042',
    name: 'Adjustable Dumbbell Set 20kg',
    description: 'Compact adjustable dumbbells with anti-slip grip handles.',
    price: 2499.0,
    imageUrl:
      'https://images.unsplash.com/photo-1685633224330-d2bd56d7adf1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    rating: 4.7,
    reviewCount: 198,
    inStock: true,
    category: 'fitness',
  },
  {
    id: 'prod-043',
    name: 'Resistance Bands Set',
    description: '5-level latex resistance bands for strength training and mobility.',
    price: 299.0,
    imageUrl:
      'https://images.unsplash.com/photo-1709315872247-644b7ff5ed10?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.5,
    reviewCount: 76,
    inStock: true,
    category: 'workout_gear',
  },
  {
    id: 'prod-044',
    name: 'Smart Fitness Tracker',
    description: 'Tracks steps, heart rate, sleep, and calorie burn — waterproof design.',
    price: 799.99,
    imageUrl:
      'https://images.unsplash.com/photo-1760088348194-a5ac70a8aa9f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074',
    rating: 4.4,
    reviewCount: 174,
    inStock: true,
    category: 'wearables',
  },
  {
    id: 'prod-045',
    name: 'Massage Gun Deep Tissue',
    description: 'Portable muscle massager with adjustable speeds and 6 attachment heads.',
    price: 1499.0,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1682094895298-bfdfd870d1b2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.7,
    reviewCount: 93,
    inStock: true,
    category: 'recovery',
  },

  // 📚 Office & Lifestyle
  {
    id: 'prod-046',
    name: 'Wireless Charging Desk Pad',
    description: 'Premium leather desk mat with built-in wireless charger and cable organizer.',
    price: 699.99,
    imageUrl: 'https://images.unsplash.com/photo-1593642634367-d91a135587b5?fit=crop&w=600',
    rating: 4.5,
    reviewCount: 58,
    inStock: true,
    category: 'office',
  },
  {
    id: 'prod-047',
    name: 'Ergonomic Office Chair',
    description: 'Mesh backrest, adjustable armrests, and lumbar support for long hours.',
    price: 2599.0,
    imageUrl:
      'https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.6,
    reviewCount: 104,
    inStock: true,
    category: 'office',
  },
  {
    id: 'prod-048',
    name: 'Laptop Stand Aluminum',
    description: 'Portable foldable stand with adjustable height and cooling design.',
    price: 499.0,
    imageUrl:
      'https://images.unsplash.com/photo-1730993872148-83acdfb597e8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
    rating: 4.8,
    reviewCount: 139,
    inStock: true,
    category: 'tech',
  },
  {
    id: 'prod-049',
    name: 'Minimalist Desk Lamp',
    description: 'Touch control LED lamp with adjustable brightness and USB charging port.',
    price: 549.99,
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1681412205381-c0e9681bcbb8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
    rating: 4.6,
    reviewCount: 87,
    inStock: true,
    category: 'office',
  },
  {
    id: 'prod-050',
    name: 'Magnetic Whiteboard Planner',
    description: 'Weekly dry erase planner for fridge or office organization.',
    price: 229.99,
    imageUrl: 'https://images.unsplash.com/photo-1593642532400-2682810df593?fit=crop&w=600',
    rating: 4.3,
    reviewCount: 55,
    inStock: true,
    category: 'stationery',
  },
];
