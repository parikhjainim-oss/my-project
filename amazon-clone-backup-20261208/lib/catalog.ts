export type CategorySlug =
  | 'mobiles'
  | 'electronics'
  | 'fashion'
  | 'home-kitchen'
  | 'beauty'
  | 'books'

export type Category = {
  slug: CategorySlug
  name: string
  image: string
  description: string
}

export type Review = {
  author: string
  rating: number
  title: string
  body: string
  date: string
  verified?: boolean
}

export type Product = {
  id: string
  slug: string
  name: string
  brand: string
  category: CategorySlug
  price: number
  mrp: number
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  highlights: string[]
  description: string
  specs: Record<string, string>
  variants?: { label: string; options: string[] }
  tags: Array<'bestseller' | 'deal' | 'trending' | 'new'>
  offerLabel?: string
  isChoice?: boolean
  addedAt: string
  reviews: Review[]
}

export const categories: Category[] = [
  {
    slug: 'mobiles',
    name: 'Mobiles',
    image: '/products/phone-nova.png',
    description: 'Latest 5G smartphones, flagship cameras & accessories',
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    image: '/products/headphones.png',
    description: 'Laptops, audio, smartwatches, TVs & work-from-home gear',
  },
  {
    slug: 'fashion',
    name: 'Fashion',
    image: '/products/kurta.png',
    description: 'Men’s & women’s apparel, ethnic wear, footwear & bags',
  },
  {
    slug: 'home-kitchen',
    name: 'Home & Kitchen',
    image: '/products/airfryer.png',
    description: 'Kitchen appliances, cookware & everyday home essentials',
  },
  {
    slug: 'beauty',
    name: 'Beauty',
    image: '/products/serum.png',
    description: 'Skincare, makeup, grooming & personal care',
  },
  {
    slug: 'books',
    name: 'Books',
    image: '/products/book.png',
    description: 'Bestselling fiction, business, self-help & exam prep',
  },
]

const sampleReviews = (product: string): Review[] => [
  {
    author: 'Rohan M.',
    rating: 5,
    title: 'Totally worth the price',
    body: `Been using the ${product} for three weeks now. Build quality is excellent and delivery was a day early.`,
    date: '2 March 2026',
    verified: true,
  },
  {
    author: 'Priya S.',
    rating: 4,
    title: 'Good, with minor nitpicks',
    body: `The ${product} does what it promises. Packaging could be better, but the product itself is solid.`,
    date: '18 February 2026',
    verified: true,
  },
  {
    author: 'Arjun K.',
    rating: 4,
    title: 'Recommended',
    body: 'Great value during the sale. Customer support was quick when I had a question about warranty.',
    date: '5 January 2026',
    verified: true,
  },
]

const raw: Omit<Product, 'reviews'>[] = [
  {
    id: 'p1',
    slug: 'nova-x5-5g-midnight-8gb-128gb',
    name: 'Nova X5 5G (Midnight Blue, 8GB RAM, 128GB Storage) | 50MP Triple Camera | 5000mAh Battery',
    brand: 'Nova',
    category: 'mobiles',
    price: 18999,
    mrp: 24999,
    rating: 4.3,
    reviewCount: 12840,
    stock: 42,
    images: ['/products/phone-nova.png'],
    highlights: [
      '6.6" FHD+ 120Hz AMOLED display for silky smooth scrolling',
      '50MP AI triple camera with night mode',
      '5000mAh battery with 33W fast charging',
      'Octa-core 5G processor with 8GB RAM',
    ],
    description:
      'The Nova X5 brings flagship-grade features to everyone. Enjoy a vivid 120Hz AMOLED display, an all-day battery and 5G connectivity across all major Indian bands.',
    specs: {
      Display: '6.6 inch AMOLED, 120Hz',
      Processor: 'Octa-core 2.4GHz 5G',
      RAM: '8 GB',
      Storage: '128 GB, expandable to 1TB',
      Battery: '5000 mAh',
      'Rear Camera': '50MP + 8MP + 2MP',
      Warranty: '1 year manufacturer warranty',
    },
    variants: { label: 'Colour', options: ['Midnight Blue', 'Ice Silver', 'Forest Green'] },
    tags: ['bestseller', 'deal'],
    offerLabel: 'No Cost EMI from ₹3,166/mo',
    isChoice: true,
    addedAt: '2026-02-10',
  },
  {
    id: 'p2',
    slug: 'pixelon-9-pro-porcelain-12gb-256gb',
    name: 'Pixelon 9 Pro (Porcelain, 12GB RAM, 256GB) | Pro-grade Camera with AI Editing',
    brand: 'Pixelon',
    category: 'mobiles',
    price: 54999,
    mrp: 69999,
    rating: 4.6,
    reviewCount: 4321,
    stock: 15,
    images: ['/products/phone-pixelon.png'],
    highlights: [
      '6.7" LTPO OLED display, up to 2400 nits',
      'Pro camera system with 5x optical zoom',
      '7 years of OS and security updates',
      'IP68 water and dust resistance',
    ],
    description:
      'Pixelon 9 Pro is engineered for photographers. Its computational camera produces stunning low-light shots, while on-device AI helps you edit, translate and summarise.',
    specs: {
      Display: '6.7 inch LTPO OLED',
      Processor: 'Pixelon Core G4',
      RAM: '12 GB',
      Storage: '256 GB',
      Battery: '4700 mAh',
      'Rear Camera': '50MP + 48MP + 48MP',
      Warranty: '1 year manufacturer warranty',
    },
    variants: { label: 'Storage', options: ['128 GB', '256 GB', '512 GB'] },
    tags: ['trending', 'new'],
    offerLabel: '₹3,000 off with SBI Credit Card',
    isChoice: true,
    addedAt: '2026-03-28',
  },
  {
    id: 'p19',
    slug: 'nova-lite-5g-arctic-6gb-128gb',
    name: 'Nova Lite 5G (Arctic Silver, 6GB RAM, 128GB Storage) | 120Hz Display | 45W Turbo Charge',
    brand: 'Nova',
    category: 'mobiles',
    price: 12999,
    mrp: 16999,
    rating: 4.1,
    reviewCount: 8420,
    stock: 60,
    images: ['/products/phone-nova.png'],
    highlights: [
      '6.5" 120Hz punch-hole display with Gorilla Glass',
      '45W Turbo Charge gives 50% in 22 minutes',
      'Dual stereo speakers with Hi-Res audio',
      'Clean Android 16 experience with 2 years OS updates',
    ],
    description:
      'Designed for smooth daily multitasking and reliable 5G speeds at an unbeatable price point.',
    specs: {
      Display: '6.5 inch FHD+ 120Hz',
      Processor: 'Snapdragon 6 Gen',
      RAM: '6 GB',
      Storage: '128 GB',
      Battery: '5000 mAh',
      Warranty: '1 year',
    },
    variants: { label: 'Colour', options: ['Arctic Silver', 'Obsidian Black'] },
    tags: ['deal', 'trending'],
    offerLabel: 'Extra ₹1,000 off on exchange',
    addedAt: '2026-03-14',
  },
  {
    id: 'p20',
    slug: 'pixelon-8a-obsidian-8gb-128gb',
    name: 'Pixelon 8a 5G (Obsidian, 8GB RAM, 128GB) | Night Sight Camera | All-Day Adaptive Battery',
    brand: 'Pixelon',
    category: 'mobiles',
    price: 34999,
    mrp: 45999,
    rating: 4.5,
    reviewCount: 5190,
    stock: 27,
    images: ['/products/phone-pixelon.png'],
    highlights: [
      '64MP OIS camera with Magic Eraser and Best Take',
      '6.1" Actua OLED 120Hz compact flagship feel',
      'IP67 water resistance and wireless charging',
    ],
    description:
      'Compact power with flagship AI camera tricks. Built to stay fast and secure for years.',
    specs: {
      Display: '6.1 inch OLED, 120Hz',
      RAM: '8 GB',
      Storage: '128 GB',
      Battery: '4492 mAh',
      Warranty: '1 year',
    },
    variants: { label: 'Colour', options: ['Obsidian', 'Porcelain', 'Bay Blue'] },
    tags: ['deal', 'bestseller'],
    offerLabel: 'Save ₹1,500 with coupon',
    addedAt: '2026-01-25',
  },
  {
    id: 'p3',
    slug: 'zentro-book-14-ultra-laptop',
    name: 'Zentro Book 14 Ultra Thin & Light Laptop | Intel Core Ultra 7 | 16GB | 512GB SSD | Windows 11',
    brand: 'Zentro',
    category: 'electronics',
    price: 62990,
    mrp: 84990,
    rating: 4.4,
    reviewCount: 2108,
    stock: 9,
    images: ['/products/laptop.png'],
    highlights: [
      '14" 2.8K OLED display with 100% DCI-P3',
      'Weighs only 1.2 kg, 14.9mm thin',
      'Up to 18 hours of battery life',
      'Backlit keyboard with fingerprint reader',
    ],
    description:
      'Built for professionals on the move. The Zentro Book 14 Ultra pairs an aluminium chassis with a gorgeous OLED display and serious performance for work and creativity.',
    specs: {
      Processor: 'Intel Core Ultra 7 155H',
      RAM: '16 GB LPDDR5X',
      Storage: '512 GB NVMe SSD',
      Display: '14 inch 2.8K OLED',
      Weight: '1.2 kg',
      OS: 'Windows 11 Home',
      Warranty: '2 years onsite warranty',
    },
    tags: ['bestseller'],
    offerLabel: 'No Cost EMI from ₹5,249/mo',
    isChoice: true,
    addedAt: '2026-01-15',
  },
  {
    id: 'p4',
    slug: 'soundwave-anc-700-wireless-headphones',
    name: 'SoundWave ANC 700 Wireless Over-Ear Headphones with Active Noise Cancellation, 40H Playback',
    brand: 'SoundWave',
    category: 'electronics',
    price: 7499,
    mrp: 14990,
    rating: 4.2,
    reviewCount: 9876,
    stock: 64,
    images: ['/products/headphones.png'],
    highlights: [
      'Hybrid ANC blocks up to 42dB of noise',
      '40 hours playback, 10 min charge = 5 hours',
      'Multipoint connectivity across two devices',
      'Plush memory-foam ear cushions',
    ],
    description:
      'Immerse yourself in rich, detailed sound. SoundWave ANC 700 tunes out traffic and office chatter so you can focus on what matters.',
    specs: {
      Type: 'Over-ear, wireless',
      Connectivity: 'Bluetooth 5.3',
      'Battery Life': '40 hours',
      'Noise Cancellation': 'Hybrid ANC',
      Weight: '250 g',
      Warranty: '1 year',
    },
    variants: { label: 'Colour', options: ['Matte Black', 'Cloud White'] },
    tags: ['deal', 'trending'],
    offerLabel: 'Save 5% with coupon',
    isChoice: true,
    addedAt: '2025-12-02',
  },
  {
    id: 'p5',
    slug: 'basspods-air-tws-earbuds',
    name: 'BassPods Air TWS Earbuds with 50H Playtime, ENC Mic, Low Latency Gaming Mode',
    brand: 'BassPods',
    category: 'electronics',
    price: 1299,
    mrp: 4999,
    rating: 4.0,
    reviewCount: 45210,
    stock: 120,
    images: ['/products/earbuds.png'],
    highlights: [
      '50 hours total playtime with case',
      'Quad-mic ENC for clear calls',
      '45ms low latency gaming mode',
      'IPX5 sweat and water resistance',
    ],
    description:
      'Compact, comfortable and loud. BassPods Air deliver punchy bass and crystal-clear calls at a price that makes sense.',
    specs: {
      Type: 'In-ear TWS',
      Connectivity: 'Bluetooth 5.3',
      'Battery Life': '50 hours with case',
      'Water Resistance': 'IPX5',
      Warranty: '1 year',
    },
    tags: ['bestseller', 'deal'],
    offerLabel: 'Extra ₹100 off on UPI',
    addedAt: '2025-11-20',
  },
  {
    id: 'p6',
    slug: 'pulse-fit-watch-3-smartwatch',
    name: 'Pulse Fit Watch 3 Smartwatch | 1.96" AMOLED | Bluetooth Calling | SpO2 & Heart Rate',
    brand: 'Pulse',
    category: 'electronics',
    price: 2499,
    mrp: 7999,
    rating: 4.1,
    reviewCount: 18342,
    stock: 80,
    images: ['/products/smartwatch.png'],
    highlights: [
      '1.96" AMOLED always-on display',
      'Bluetooth calling with built-in mic and speaker',
      '100+ sports modes, SpO2 and sleep tracking',
      'Up to 7 days battery life',
    ],
    description:
      'Stay on top of your health and notifications. Pulse Fit Watch 3 combines a bright AMOLED screen with comprehensive health tracking.',
    specs: {
      Display: '1.96 inch AMOLED',
      'Battery Life': 'Up to 7 days',
      'Water Resistance': 'IP68',
      Compatibility: 'Android & iOS',
      Warranty: '1 year',
    },
    variants: { label: 'Strap', options: ['Jet Black', 'Olive', 'Rose Pink'] },
    tags: ['deal', 'trending'],
    offerLabel: 'Save ₹200 with coupon',
    addedAt: '2026-02-25',
  },
  {
    id: 'p7',
    slug: 'visio-43-inch-4k-smart-tv',
    name: 'Visio 108 cm (43 inches) 4K Ultra HD Smart LED TV with Dolby Audio',
    brand: 'Visio',
    category: 'electronics',
    price: 24999,
    mrp: 39999,
    rating: 4.3,
    reviewCount: 6540,
    stock: 14,
    images: ['/products/tv.png'],
    highlights: [
      '4K Ultra HD with HDR10+',
      '30W speakers with Dolby Audio',
      'Built-in apps: streaming, games and more',
      '3 HDMI and 2 USB ports',
    ],
    description:
      'Bring the cinema home. The Visio 43" 4K Smart TV delivers lifelike pictures with HDR10+ and immersive sound.',
    specs: {
      'Screen Size': '108 cm (43 inches)',
      Resolution: '4K Ultra HD (3840 x 2160)',
      'Refresh Rate': '60 Hz',
      Audio: '30W Dolby Audio',
      Warranty: '1 year + 1 year on panel',
    },
    tags: ['bestseller', 'deal'],
    offerLabel: 'Free wall-mount installation',
    addedAt: '2025-10-11',
  },
  {
    id: 'p21',
    slug: 'zentro-flex-15-ryzen-laptop',
    name: 'Zentro Flex 15 Everyday Laptop | Ryzen 5 | 16GB RAM | 512GB SSD | Anti-Glare FHD',
    brand: 'Zentro',
    category: 'electronics',
    price: 41990,
    mrp: 58990,
    rating: 4.2,
    reviewCount: 3420,
    stock: 22,
    images: ['/products/laptop.png'],
    highlights: [
      'AMD Ryzen 5 7530U 6-core processor',
      '15.6" FHD IPS anti-glare display',
      'Fast charge 0 to 80% in 45 minutes',
      'Pre-loaded MS Office Home & Student',
    ],
    description:
      'A dependable workhorse for students, developers, and home offices with a crisp full-size keyboard.',
    specs: {
      Processor: 'AMD Ryzen 5 7530U',
      RAM: '16 GB DDR4',
      Storage: '512 GB SSD',
      Display: '15.6 inch FHD',
      Warranty: '1 year onsite',
    },
    tags: ['deal', 'new'],
    offerLabel: '10% Instant Bank Discount',
    addedAt: '2026-03-20',
  },
  {
    id: 'p22',
    slug: 'soundwave-studio-pro-buds',
    name: 'SoundWave Studio Buds ANC True Wireless Earbuds | Spatial Audio | Wireless Charging',
    brand: 'SoundWave',
    category: 'electronics',
    price: 3499,
    mrp: 6999,
    rating: 4.4,
    reviewCount: 6810,
    stock: 48,
    images: ['/products/earbuds.png'],
    highlights: [
      '38dB hybrid active noise cancellation',
      '11mm dynamic drivers with spatial audio',
      'Wireless charging case + USB-C fast charge',
    ],
    description:
      'Flagship sound in a pocket-sized case. Ideal for daily commutes, calls, and workouts.',
    specs: {
      Type: 'In-ear ANC TWS',
      'Battery Life': '36 hours total',
      Waterproof: 'IPX5',
      Warranty: '1 year',
    },
    tags: ['trending', 'new'],
    offerLabel: 'Save ₹300 with coupon',
    addedAt: '2026-03-19',
  },
  {
    id: 'p8',
    slug: 'urban-threads-mens-cotton-polo',
    name: "Urban Threads Men's Regular Fit Cotton Polo T-Shirt",
    brand: 'Urban Threads',
    category: 'fashion',
    price: 549,
    mrp: 1299,
    rating: 4.1,
    reviewCount: 23110,
    stock: 200,
    images: ['/products/polo.png'],
    highlights: [
      '100% combed cotton pique fabric',
      'Regular fit with ribbed collar',
      'Machine washable, colour-fast',
    ],
    description:
      'A wardrobe essential. Breathable cotton pique keeps you comfortable all day, from office to weekend.',
    specs: {
      Material: '100% Cotton',
      Fit: 'Regular',
      Sleeve: 'Half sleeve',
      Care: 'Machine wash',
    },
    variants: { label: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
    tags: ['bestseller', 'deal'],
    offerLabel: 'Buy 2 get extra 10% off',
    isChoice: true,
    addedAt: '2026-01-05',
  },
  {
    id: 'p9',
    slug: 'ethnic-weave-womens-anarkali-kurta',
    name: "Ethnic Weave Women's Cotton Printed Anarkali Kurta",
    brand: 'Ethnic Weave',
    category: 'fashion',
    price: 1099,
    mrp: 2799,
    rating: 4.2,
    reviewCount: 8762,
    stock: 55,
    images: ['/products/kurta.png'],
    highlights: [
      'Pure cotton with hand-block inspired print',
      'Flared anarkali silhouette, calf length',
      'Three-quarter sleeves with round neck',
    ],
    description:
      'Celebrate every occasion in this graceful anarkali. Soft cotton and a flattering flare make it ideal for festive days and casual outings alike.',
    specs: {
      Material: '100% Cotton',
      Length: 'Calf length',
      Sleeve: '3/4 sleeve',
      Care: 'Hand wash',
    },
    variants: { label: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] },
    tags: ['trending', 'deal'],
    offerLabel: 'Wardrobe Refresh Deal',
    addedAt: '2026-03-02',
  },
  {
    id: 'p10',
    slug: 'silk-route-banarasi-silk-saree',
    name: "Silk Route Women's Banarasi Art Silk Saree with Zari Border and Blouse Piece",
    brand: 'Silk Route',
    category: 'fashion',
    price: 1899,
    mrp: 4999,
    rating: 4.4,
    reviewCount: 3198,
    stock: 30,
    images: ['/products/saree.png'],
    highlights: [
      'Art silk with woven zari border',
      '5.5 m saree with 0.8 m blouse piece',
      'Rich drape, ideal for weddings and festivals',
    ],
    description:
      'Timeless elegance in emerald green. This Banarasi-style saree features intricate zari work that catches the light beautifully.',
    specs: {
      Material: 'Art Silk',
      Length: '5.5 m + 0.8 m blouse',
      Occasion: 'Festive, Wedding',
      Care: 'Dry clean only',
    },
    tags: ['new', 'deal'],
    offerLabel: 'Festive Special Offer',
    addedAt: '2026-04-01',
  },
  {
    id: 'p11',
    slug: 'stride-runner-mens-running-shoes',
    name: "Stride Runner Men's Lightweight Mesh Running Shoes",
    brand: 'Stride',
    category: 'fashion',
    price: 1799,
    mrp: 3999,
    rating: 4.0,
    reviewCount: 11420,
    stock: 70,
    images: ['/products/shoes.png'],
    highlights: [
      'Breathable engineered mesh upper',
      'Cushioned EVA midsole for long runs',
      'Anti-skid rubber outsole',
    ],
    description:
      'Built for daily miles. Stride Runner offers responsive cushioning and a breathable fit for running, gym and walking.',
    specs: {
      Upper: 'Mesh',
      Sole: 'EVA + Rubber',
      Closure: 'Lace-up',
      Weight: '260 g (per shoe)',
    },
    variants: { label: 'UK Size', options: ['6', '7', '8', '9', '10', '11'] },
    tags: ['trending', 'deal'],
    offerLabel: 'Min. 50% off',
    addedAt: '2026-02-14',
  },
  {
    id: 'p12',
    slug: 'trailmate-30l-laptop-backpack',
    name: 'TrailMate 30L Water Resistant Laptop Backpack with USB Charging Port',
    brand: 'TrailMate',
    category: 'fashion',
    price: 999,
    mrp: 2499,
    rating: 4.3,
    reviewCount: 15230,
    stock: 95,
    images: ['/products/backpack.png'],
    highlights: [
      'Fits laptops up to 15.6 inches',
      'Water-resistant polyester fabric',
      'Built-in USB charging port',
    ],
    description:
      'Your everyday companion for college, office and travel. Thoughtful compartments keep your gear organised.',
    specs: {
      Capacity: '30 L',
      Material: 'Polyester',
      'Laptop Compartment': 'Up to 15.6 inch',
      Warranty: '1 year',
    },
    tags: ['bestseller', 'deal'],
    offerLabel: 'Top rated under ₹999',
    isChoice: true,
    addedAt: '2025-12-20',
  },
  {
    id: 'p23',
    slug: 'urban-threads-pack-of-3-tees',
    name: "Urban Threads Men's Cotton Crew Neck T-Shirts (Pack of 3, Assorted)",
    brand: 'Urban Threads',
    category: 'fashion',
    price: 799,
    mrp: 1999,
    rating: 4.2,
    reviewCount: 14800,
    stock: 150,
    images: ['/products/polo.png'],
    highlights: [
      '180 GSM bio-washed combed cotton',
      'Pre-shrunk fabric retains shape wash after wash',
      'Value pack of 3 everyday essentials',
    ],
    description:
      'Soft, breathable crew-neck tees engineered for Indian summers.',
    specs: {
      Material: '100% Cotton',
      Pack: '3 T-Shirts',
      Fit: 'Regular',
    },
    variants: { label: 'Size', options: ['S', 'M', 'L', 'XL'] },
    tags: ['deal', 'bestseller'],
    offerLabel: 'Combo Savings',
    addedAt: '2026-02-18',
  },
  {
    id: 'p13',
    slug: 'kitchenpro-750w-mixer-grinder',
    name: 'KitchenPro 750W Mixer Grinder with 3 Stainless Steel Jars (White)',
    brand: 'KitchenPro',
    category: 'home-kitchen',
    price: 2999,
    mrp: 5499,
    rating: 4.2,
    reviewCount: 21400,
    stock: 38,
    images: ['/products/mixer.png'],
    highlights: [
      'Powerful 750W copper motor',
      '3 leak-proof stainless steel jars',
      'Overload protection and 3-speed control',
    ],
    description:
      'From chutneys to idli batter, KitchenPro handles it all. A powerful motor and sharp blades make grinding effortless.',
    specs: {
      Power: '750 W',
      Jars: '3 (1.5L, 1L, 0.5L)',
      Speed: '3 speed + pulse',
      Warranty: '2 years, 5 years on motor',
    },
    tags: ['bestseller', 'deal'],
    offerLabel: 'Save 5% with coupon',
    isChoice: true,
    addedAt: '2025-09-30',
  },
  {
    id: 'p14',
    slug: 'steelchef-5l-pressure-cooker',
    name: 'SteelChef 5 Litre Stainless Steel Inner Lid Pressure Cooker (Induction & Gas Compatible)',
    brand: 'SteelChef',
    category: 'home-kitchen',
    price: 1649,
    mrp: 2650,
    rating: 4.5,
    reviewCount: 30210,
    stock: 110,
    images: ['/products/cooker.png'],
    highlights: [
      'Food-grade stainless steel body',
      'Works on induction and gas stoves',
      'Safety valve with gasket release system',
    ],
    description:
      'Cook faster and healthier. SteelChef pressure cooker is built to last with a thick sandwich bottom for even heating.',
    specs: {
      Capacity: '5 L',
      Material: 'Stainless Steel',
      Compatibility: 'Induction, Gas',
      Warranty: '5 years',
    },
    tags: ['bestseller'],
    offerLabel: 'Top Kitchen Pick',
    isChoice: true,
    addedAt: '2025-08-12',
  },
  {
    id: 'p15',
    slug: 'crispair-4-2l-digital-air-fryer',
    name: 'CrispAir 4.2L Digital Air Fryer with 8 Presets, Uses 90% Less Oil',
    brand: 'CrispAir',
    category: 'home-kitchen',
    price: 4999,
    mrp: 9999,
    rating: 4.3,
    reviewCount: 7680,
    stock: 22,
    images: ['/products/airfryer.png'],
    highlights: [
      '4.2 L basket, ideal for families of 3-4',
      '8 one-touch presets with digital display',
      'Rapid air technology for crisp results',
    ],
    description:
      'Enjoy crispy samosas, fries and tikkas with up to 90% less oil. Dishwasher-safe basket makes clean-up a breeze.',
    specs: {
      Capacity: '4.2 L',
      Power: '1500 W',
      Presets: '8',
      Warranty: '2 years',
    },
    tags: ['deal', 'trending', 'new'],
    offerLabel: '50% off Limited Time Deal',
    addedAt: '2026-03-18',
  },
  {
    id: 'p24',
    slug: 'steelchef-3l-handi-cooker',
    name: 'SteelChef 3 Litre Tri-Ply Induction Base Handi Pressure Cooker with Glass Lid',
    brand: 'SteelChef',
    category: 'home-kitchen',
    price: 1399,
    mrp: 2299,
    rating: 4.4,
    reviewCount: 9120,
    stock: 68,
    images: ['/products/cooker.png'],
    highlights: [
      '3-layer tri-ply body prevents burning',
      'Includes tempered glass serving lid',
      'Ideal for 2-3 members',
    ],
    description:
      'Cook and serve directly on the dining table with this sleek stainless steel handi cooker.',
    specs: {
      Capacity: '3 L',
      Material: 'Tri-Ply Stainless Steel',
      Warranty: '5 years',
    },
    tags: ['deal'],
    offerLabel: 'Under ₹1,500',
    addedAt: '2026-01-29',
  },
  {
    id: 'p25',
    slug: 'crispair-6l-family-air-fryer-pro',
    name: 'CrispAir 6.0L XL Viewing Window Air Fryer | 1700W | Shake Reminder & Dehydrate Mode',
    brand: 'CrispAir',
    category: 'home-kitchen',
    price: 6799,
    mrp: 12999,
    rating: 4.5,
    reviewCount: 2890,
    stock: 19,
    images: ['/products/airfryer.png'],
    highlights: [
      'Extra-large 6L basket fits a whole roast or 8 samosas',
      'Illuminated glass window lets you watch food crisp',
      '10 presets including Bake, Roast & Reheat',
    ],
    description:
      'Built for large families and weekend hosting with fast heat-up and effortless non-stick cleanup.',
    specs: {
      Capacity: '6.0 L',
      Power: '1700 W',
      Warranty: '2 years',
    },
    tags: ['new', 'trending'],
    offerLabel: 'Extra ₹500 off coupon',
    addedAt: '2026-03-25',
  },
  {
    id: 'p16',
    slug: 'glow-lab-vitamin-c-face-serum',
    name: 'Glow Lab 10% Vitamin C Face Serum for Radiant Skin, 30 ml',
    brand: 'Glow Lab',
    category: 'beauty',
    price: 449,
    mrp: 699,
    rating: 4.2,
    reviewCount: 19870,
    stock: 300,
    images: ['/products/serum.png'],
    highlights: [
      '10% Vitamin C with Hyaluronic Acid',
      'Fades dark spots and evens skin tone',
      'Dermatologically tested, suitable for all skin types',
    ],
    description:
      'A lightweight serum that brightens dull skin. Use daily in the morning before sunscreen for best results.',
    specs: {
      Volume: '30 ml',
      'Skin Type': 'All',
      'Key Ingredients': 'Vitamin C, Hyaluronic Acid',
      'Shelf Life': '24 months',
    },
    tags: ['bestseller', 'trending'],
    offerLabel: 'Subscribe & Save 10%',
    isChoice: true,
    addedAt: '2026-01-22',
  },
  {
    id: 'p17',
    slug: 'velvet-matte-lipstick-set-of-4',
    name: 'Velvet Matte Long Lasting Lipstick Set of 4 (Red, Nude, Pink, Berry)',
    brand: 'Velvet',
    category: 'beauty',
    price: 599,
    mrp: 1196,
    rating: 4.0,
    reviewCount: 6120,
    stock: 140,
    images: ['/products/lipstick.png'],
    highlights: [
      'Transfer-proof matte finish for up to 12 hours',
      'Enriched with Vitamin E and jojoba oil',
      'Cruelty-free and paraben-free',
    ],
    description:
      'Four everyday shades in one set. Creamy application dries to a comfortable velvet matte finish.',
    specs: {
      Quantity: '4 x 4.2 g',
      Finish: 'Matte',
      'Cruelty Free': 'Yes',
    },
    tags: ['deal'],
    offerLabel: '50% off Combo',
    addedAt: '2026-02-03',
  },
  {
    id: 'p26',
    slug: 'glow-lab-niacinamide-barrier-serum',
    name: 'Glow Lab 5% Niacinamide + Zinc Pore Refining Serum, 30 ml | Oil Control',
    brand: 'Glow Lab',
    category: 'beauty',
    price: 399,
    mrp: 599,
    rating: 4.3,
    reviewCount: 11240,
    stock: 180,
    images: ['/products/serum.png'],
    highlights: [
      'Balances excess sebum and tightens visible pores',
      'Fragrance-free and non-comedogenic formula',
      'Strengthens skin barrier within 2 weeks',
    ],
    description:
      'Gentle daily niacinamide serum crafted for humid Indian weather and acne-prone skin.',
    specs: {
      Volume: '30 ml',
      'Skin Type': 'Oily & Combination',
      'Fragrance Free': 'Yes',
    },
    tags: ['new', 'trending'],
    offerLabel: 'Under ₹499',
    addedAt: '2026-03-11',
  },
  {
    id: 'p27',
    slug: 'velvet-satin-lip-crayon-duo',
    name: 'Velvet Hydra-Satin Lip Crayon Duo (Caramel Nude & Rose Mauve)',
    brand: 'Velvet',
    category: 'beauty',
    price: 349,
    mrp: 698,
    rating: 4.1,
    reviewCount: 4120,
    stock: 90,
    images: ['/products/lipstick.png'],
    highlights: [
      'Shea butter infused hydrating tint',
      'One-stroke rich pigment with built-in sharpener',
    ],
    description:
      'Comfortable satin wear that stays fresh through coffee and meetings.',
    specs: {
      Quantity: '2 x 2.8 g',
      Finish: 'Satin Matte',
    },
    tags: ['deal'],
    offerLabel: 'Buy 1 Get 1 Value',
    addedAt: '2026-02-28',
  },
  {
    id: 'p18',
    slug: 'the-monsoon-ledger-paperback',
    name: 'The Monsoon Ledger: A Novel (Paperback)',
    brand: 'Inkwell Press',
    category: 'books',
    price: 299,
    mrp: 499,
    rating: 4.6,
    reviewCount: 2840,
    stock: 75,
    images: ['/products/book.png'],
    highlights: [
      'Bestselling literary fiction set in 1970s Bombay',
      '384 pages, English',
      'Shortlisted for the Coastline Fiction Prize',
    ],
    description:
      'A sweeping family saga of ambition, secrets and the rains that bind a city together. Readers call it “impossible to put down.”',
    specs: {
      Publisher: 'Inkwell Press',
      Language: 'English',
      Pages: '384',
      Format: 'Paperback',
    },
    tags: ['bestseller', 'new'],
    offerLabel: 'Top Fiction Pick',
    isChoice: true,
    addedAt: '2026-03-10',
  },
  {
    id: 'p28',
    slug: 'compound-habits-daily-playbook',
    name: 'Compound Habits: Tiny Daily Systems for Remarkable Results (Hardcover)',
    brand: 'Inkwell Press',
    category: 'books',
    price: 429,
    mrp: 799,
    rating: 4.7,
    reviewCount: 16540,
    stock: 110,
    images: ['/products/book.png'],
    highlights: [
      'Practical framework for building lasting habits',
      'Includes chapter worksheets and habit tracker templates',
      '312 pages, premium hardcover edition',
    ],
    description:
      'Learn how small 1% daily improvements compound into extraordinary personal and career breakthroughs.',
    specs: {
      Publisher: 'Inkwell Press',
      Language: 'English',
      Pages: '312',
      Format: 'Hardcover',
    },
    tags: ['bestseller', 'deal'],
    offerLabel: '46% off Bestseller',
    addedAt: '2026-01-08',
  },
  {
    id: 'p29',
    slug: 'designing-scalable-systems-india-edition',
    name: 'Designing Scalable Web Systems: Architecture, Caching & Distributed Data (Paperback)',
    brand: 'Inkwell Press',
    category: 'books',
    price: 549,
    mrp: 899,
    rating: 4.8,
    reviewCount: 4920,
    stock: 44,
    images: ['/products/book.png'],
    highlights: [
      'Real-world case studies from high-traffic Indian fintech & e-commerce apps',
      'Covers microservices, queues, CDNs, and database sharding',
      '460 pages with clear architecture diagrams',
    ],
    description:
      'Essential engineering handbook for backend, full-stack, and systems interviews.',
    specs: {
      Publisher: 'Inkwell Press',
      Language: 'English',
      Pages: '460',
      Format: 'Paperback',
    },
    tags: ['trending', 'new'],
    offerLabel: 'Developer Favorite',
    addedAt: '2026-03-22',
  },
]

export const products: Product[] = raw.map((p) => ({
  ...p,
  reviews: sampleReviews(p.brand + ' ' + p.category.replace('-', ' ')),
}))

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id)
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function discountPercent(p: Pick<Product, 'price' | 'mrp'>) {
  return Math.round(((p.mrp - p.price) / p.mrp) * 100)
}

export function getByTag(tag: Product['tags'][number]) {
  return products.filter((p) => p.tags.includes(tag))
}

export function getByCategory(slug: CategorySlug) {
  return products.filter((p) => p.category === slug)
}

export function getRelated(product: Product, limit = 8) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, limit)
}

export const allBrands = Array.from(new Set(products.map((p) => p.brand))).sort()

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest' | 'rating'

export type SearchParams = {
  k?: string
  category?: string
  brand?: string | string[]
  minPrice?: string
  maxPrice?: string
  rating?: string
  discount?: string
  inStock?: string
  sort?: string
  page?: string
  tag?: string
}

export const PAGE_SIZE = 12

export function searchProducts(params: SearchParams) {
  const q = (params.k ?? '').trim().toLowerCase()
  const brands = params.brand ? (Array.isArray(params.brand) ? params.brand : [params.brand]) : []
  const min = Number(params.minPrice) || 0
  const max = Number(params.maxPrice) || Infinity
  const minRating = Number(params.rating) || 0
  const minDiscount = Number(params.discount) || 0

  let results = products.filter((p) => {
    if (q) {
      const haystack = `${p.name} ${p.brand} ${getCategory(p.category)?.name ?? ''}`.toLowerCase()
      if (!q.split(/\s+/).every((term) => haystack.includes(term))) return false
    }
    if (params.category && p.category !== params.category) return false
    if (brands.length && !brands.includes(p.brand)) return false
    if (p.price < min || p.price > max) return false
    if (p.rating < minRating) return false
    if (discountPercent(p) < minDiscount) return false
    if (params.inStock === '1' && p.stock === 0) return false
    if (params.tag && !p.tags.includes(params.tag as Product['tags'][number])) return false
    return true
  })

  const sort = (params.sort ?? 'featured') as SortKey
  results = [...results].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'popularity':
        return b.reviewCount - a.reviewCount
      case 'newest':
        return b.addedAt.localeCompare(a.addedAt)
      case 'rating':
        return b.rating - a.rating
      default:
        return Number(b.tags.includes('bestseller')) - Number(a.tags.includes('bestseller'))
    }
  })

  const total = results.length
  const page = Math.max(1, Number(params.page) || 1)
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
  return {
    total,
    page,
    pageCount,
    items: results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  }
}
