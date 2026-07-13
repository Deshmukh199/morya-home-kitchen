export const menuCards = [
  {
    slug: 'don-bhaji-teen-poli',
    title: 'Two Veg Curries & Three Rotis',
    price: '₹150',
    description: 'A perfect daily meal consisting of two fresh seasonal vegetable curries and three soft handmade rotis.',
    image: '/images/thali.png',
    actionLabel: 'Order Now',
    detailLabel: 'View Details'
  },
  {
    slug: 'sampurna-jevan',
    featured: true, 
    label: 'MOST POPULAR',
    title: 'Complete Thali',
    price: '₹350',
    features: ['Vaaran (lentil soup)', 'Two vegetable curries', 'Three rotis', 'Koshimbir, curd, papad', 'Sweet (special)'],
    image: '/images/thali.png',
    actionLabel: 'Order Full Thali'
  },
  {
    slug: 'extra-side-dishes',
    title: 'Extra & Side Dishes',
    image: '/images/thalipith.png',
    extras: [
      { name: 'Puran Poli', price: '₹40' },
      { name: 'Plain Roti', price: '₹12' },
      { name: 'Extra Vegetable', price: '₹30' }
    ],
    badge: 'Seasonal Specials coming soon',
    ctaLabel: 'View All'
  }
];

export const breakfastItems = [
  {
    slug: 'kande-poha',
    title: 'Kande Poha',
    description: 'Classic flattened rice tempered with onions, peanuts, and fresh coriander.',
    price: '₹40',
    image: '/images/poha.png',
    tag: 'MORNING ONLY',
    details: 'Soft poha tossed with fresh curry leaves, mustard seeds, and roasted peanuts.'
  },
  {
    slug: 'tupatli-upma',
    title: 'Sajuk Tupatli Upma',
    description: 'Savory semolina porridge cooked in pure ghee with fresh vegetables.',
    price: '₹50',
    image: '/images/dal_khichadi.png',
    tag: 'MORNING ONLY',
    details: 'Rich upma with crunchy nuts, curry leaves, and a hint of lemon.'
  },
  {
    slug: 'goad-shira',
    title: 'Goad Shira',
    description: 'Sweet semolina dessert with dry fruits and hint of cardamom.',
    price: '₹60',
    image: '/images/poha.png',
    tag: 'MORNING ONLY',
    details: 'Warm shira made with ghee, cardamom, and a crown of raisins and cashews.'
  },
  {
    slug: 'poli-baji',
    title: 'Poli Baji',
    description: 'Sweet poli paired with spiced gram curry - classic Maharashtrian comfort.',
    price: '₹60',
    image: '/images/paratha.png',
    tag: 'TIFFIN',
    details: 'Authentic poli baji made fresh daily with traditional recipe.'
  },
  {
    slug: 'full-tiffin',
    title: 'Full Tiffin',
    description: 'Complete meal with rotis, vegetables, papad, and sweet.',
    price: '₹80',
    image: '/images/thali.png',
    tag: 'TIFFIN',
    details: 'Full homestyle meal perfectly portioned for your day.'
  },
  {
    slug: 'methi-thalipith',
    title: 'Methi Thalipith',
    description: 'Crispy multigrain flatbread with fresh fenugreek leaves, served with curd & chutney.',
    price: '₹60',
    image: '/images/thalipith.png',
    tag: 'BREAKFAST',
    details: 'Healthy bhajani thalipith infused with fragrant methi, shallow fried to golden perfection.'
  },
  {
    slug: 'onion-thalipith',
    title: 'Onion Thalipith',
    description: 'Savory multigrain thalipith packed with caramelized onions, spices, served with chutney.',
    price: '₹60',
    image: '/images/thalipith.png',
    tag: 'BREAKFAST',
    details: 'Soft inside, crispy outside — traditional bhajani thalipith with onion filling and green chutney.'
  },
  {
    slug: 'butter-thalipith',
    title: 'Butter Thalipith',
    description: 'Golden thalipith topped with generous fresh white butter, served with curd & chutney.',
    price: '₹70',
    image: '/images/thalipith.png',
    tag: 'SPECIAL',
    details: 'Our signature thalipith — slathered with homemade white butter (loni) and paired with fresh curd and green chutney.'
  },
  {
    slug: 'onion-paratha',
    title: 'Onion Paratha',
    description: 'Flaky whole-wheat paratha stuffed with spiced onion filling, served with curd.',
    price: '₹55',
    image: '/images/paratha.png',
    tag: 'BREAKFAST',
    details: 'Lightly golden paratha filled with seasoned onions, coriander and green chillies — best with butter.'
  },
  {
    slug: 'cheese-paratha',
    title: 'Cheese Paratha',
    description: 'Melted cheese-stuffed paratha, crispy outside with a gooey cheesy center.',
    price: '₹70',
    image: '/images/paratha.png',
    tag: 'KIDS FAV',
    details: 'Whole-wheat paratha loaded with grated cheese and seasoning, pan-fried with butter.'
  },
  {
    slug: 'garlic-paratha',
    title: 'Garlic Paratha',
    description: 'Aromatic garlic-infused paratha with herbs, crispy and flavor-packed.',
    price: '₹60',
    image: '/images/paratha.png',
    tag: 'BREAKFAST',
    details: 'Rustic paratha brushed with garlic-green chilli paste, tawa-roasted with ghee.'
  },
  {
    slug: 'mix-veg-paratha',
    title: 'Special Mix Veg Paratha',
    description: 'Our signature paratha stuffed with a seasonal mixed vegetable filling — a wholesome breakfast.',
    price: '₹75',
    image: '/images/paratha.png',
    tag: '⭐ SPECIAL',
    details: 'Packed with carrots, peas, capsicum, and spiced to perfection. Morya\'s special house paratha recipe!'
  }
];

export const nightDishItems = [
  {
    slug: 'dal-khichadi',
    title: 'Special Dal Khichadi',
    description: 'Comforting one-pot rice & lentil dish cooked with ghee and whole spices — a warm hug in a bowl.',
    price: '₹80',
    image: '/images/dal_khichadi.png',
    tag: '⭐ SPECIAL',
    details: 'Slow-cooked toor dal and rice with turmeric, ghee tadka, and fresh coriander garnish.'
  },
  {
    slug: 'ukkad-shangule',
    title: 'Ukkad Shangule',
    description: 'Traditional Maharashtrian steamed rice flour dumplings — light, healthy and deeply satisfying.',
    price: '₹70',
    image: '/images/thalipith.png',
    tag: 'TRADITIONAL',
    details: 'Soft rice flour dumplings steamed to perfection, served with coconut chutney and ghee.'
  },
  {
    slug: 'varan-phala',
    title: 'Varan Phala',
    description: 'Rustic wheat flour pieces slow-cooked in a lentil gravy — the ultimate Maharashtrian comfort food.',
    price: '₹90',
    image: '/images/thali.png',
    tag: '⭐ SPECIAL',
    details: 'Handmade wheat phala (dumplings) simmered in rich toor dal varan — a staple of every Maharashtrian home.'
  }
];

export const productItems = [
  {
    slug: 'don-bhaji-teen-poli',
    title: 'Two Veg Curries & Three Rotis',
    category: 'Meals',
    price: 150,
    inStock: true,
    image: '/images/thali.png',
    overview: 'Two seasonal vegetable curries paired with handmade millet rotis for a wholesome Maharashtrian meal.',
    details: ['Fresh seasonal vegetables', 'Three handmade rotis', 'Balanced spices', 'Homestyle aroma'],
    availability: 'Everyday special',
    tags: ['Veg', 'Home-cooked', 'Wholesome']
  },
  {
    slug: 'sampurna-jevan',
    title: 'Complete Thali',
    category: 'Meals',
    price: 350,
    inStock: true,
    image: '/images/thali.png',
    overview: 'A complete Maharashtrian thali with vada, vegetable curries, roti, salad, papad, and a sweet finish.',
    details: ['Varan', 'Two vegetable curries', 'Three rotis', 'Koshimbir, papad, kurdai', 'Sweet surprise'],
    availability: 'Chef special',
    tags: ['Vegetarian', 'Thali', 'Signature']
  },
  {
    slug: 'kande-poha',
    title: 'Kande Poha',
    category: 'Breakfast',
    price: 40,
    inStock: true,
    image: '/images/poha.png',
    overview: 'Flattened rice tossed with onions, mustard seeds, peanuts, and fresh coriander.',
    details: ['Light breakfast', 'Crunchy peanuts', 'Aromatic curry leaves', 'Perfect with chai'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Light', 'Veg']
  },
  {
    slug: 'tupatli-upma',
    title: 'Sajuk Tupatli Upma',
    category: 'Breakfast',
    price: 50,
    inStock: true,
    image: '/images/dal_khichadi.png',
    overview: 'Creamy semolina cooked in pure ghee with fresh vegetables and spices.',
    details: ['Savory texture', 'Pure ghee flavor', 'Seasonal vegetables', 'Comfort breakfast'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Comfort', 'Veg']
  },
  {
    slug: 'goad-shira',
    title: 'Goad Shira',
    category: 'Breakfast',
    price: 60,
    inStock: true,
    image: '/images/poha.png',
    overview: 'Sweet semolina dessert tempered with cardamom, dry fruits, and ghee.',
    details: ['Rich dessert', 'Dry fruits', 'Warm aroma', 'Festive favorite'],
    availability: 'Morning only',
    tags: ['Sweet', 'Dessert', 'Veg']
  },
  {
    slug: 'poli-baji',
    title: 'Poli Baji',
    category: 'Tiffin',
    price: 60,
    inStock: true,
    image: '/images/paratha.png',
    overview: 'Sweet poli flatbread with spiced gram curry - classic Maharashtrian tiffin.',
    details: ['Sweet poli', 'Gram curry', 'Traditional recipe', 'Fresh daily'],
    availability: 'Everyday',
    tags: ['Tiffin', 'Comfort', 'Veg']
  },
  {
    slug: 'full-tiffin',
    title: 'Full Tiffin',
    category: 'Tiffin',
    price: 80,
    inStock: true,
    image: '/images/thali.png',
    overview: 'Complete meal with rotis, vegetables, papad, pickle, and a sweet dessert.',
    details: ['Two rotis', 'Two vegetables', 'Papad & pickle', 'Sweet finish'],
    availability: 'Everyday special',
    tags: ['Tiffin', 'Complete Meal', 'Veg']
  },
  {
    slug: 'methi-thalipith',
    title: 'Methi Thalipith',
    category: 'Breakfast',
    price: 60,
    inStock: true,
    image: '/images/thalipith.png',
    overview: 'Crispy multigrain flatbread with fresh fenugreek leaves — served with curd & green chutney.',
    details: ['Bhajani flour base', 'Fresh methi leaves', 'Served with curd & chutney', 'Shallow fried in oil'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Healthy', 'Thalipith']
  },
  {
    slug: 'onion-thalipith',
    title: 'Onion Thalipith',
    category: 'Breakfast',
    price: 60,
    inStock: true,
    image: '/images/thalipith.png',
    overview: 'Savory multigrain thalipith packed with caramelized onions and spices, served with green chutney.',
    details: ['Soft inside crispy outside', 'Caramelized onion filling', 'Traditional bhajani flour', 'Green chutney on side'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Savory', 'Thalipith']
  },
  {
    slug: 'butter-thalipith',
    title: 'Butter Thalipith',
    category: 'Breakfast',
    price: 70,
    inStock: true,
    image: '/images/thalipith.png',
    overview: 'Golden thalipith topped with generous fresh white butter (loni), served with curd & green chutney.',
    details: ['Topped with homemade loni', 'Crispy bhajani thalipith', 'Served with curd & chutney', 'Signature recipe'],
    availability: 'Morning special',
    tags: ['Breakfast', 'Special', 'Thalipith']
  },
  {
    slug: 'onion-paratha',
    title: 'Onion Paratha',
    category: 'Breakfast',
    price: 55,
    inStock: true,
    image: '/images/paratha.png',
    overview: 'Flaky whole-wheat paratha stuffed with spiced onion filling, served with curd.',
    details: ['Whole-wheat dough', 'Spiced onion filling', 'Pan-fried with butter', 'Served with fresh curd'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Paratha', 'Veg']
  },
  {
    slug: 'cheese-paratha',
    title: 'Cheese Paratha',
    category: 'Breakfast',
    price: 70,
    inStock: true,
    image: '/images/paratha.png',
    overview: 'Melted cheese-stuffed paratha, crispy outside with a gooey cheesy center.',
    details: ['Generous cheese filling', 'Crispy golden crust', 'Pan-fried with butter', 'Kids favorite!'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Paratha', 'Kids Fav']
  },
  {
    slug: 'garlic-paratha',
    title: 'Garlic Paratha',
    category: 'Breakfast',
    price: 60,
    inStock: true,
    image: '/images/paratha.png',
    overview: 'Aromatic garlic-infused paratha with herbs, crispy and full of bold flavor.',
    details: ['Garlic-chilli paste brushed', 'Tawa roasted with ghee', 'Aromatic herb stuffing', 'Rustic homestyle flavor'],
    availability: 'Morning only',
    tags: ['Breakfast', 'Paratha', 'Garlic']
  },
  {
    slug: 'mix-veg-paratha',
    title: 'Special Mix Veg Paratha',
    category: 'Breakfast',
    price: 75,
    inStock: true,
    image: '/images/paratha.png',
    overview: 'Our signature paratha stuffed with a seasonal mixed vegetable filling — wholesome & satisfying.',
    details: ['Seasonal veggies filling', 'Carrots, peas & capsicum', 'Morya special spice blend', 'Served with pickle & curd'],
    availability: 'Morning special',
    tags: ['Breakfast', 'Special', 'Paratha']
  },
  {
    slug: 'dal-khichadi',
    title: 'Special Dal Khichadi',
    category: 'Night Dishes',
    price: 80,
    inStock: true,
    image: '/images/dal_khichadi.png',
    overview: 'Comforting one-pot rice & lentil dish cooked with ghee and whole spices — a warm hug in a bowl.',
    details: ['Slow-cooked toor dal & rice', 'Ghee tadka with whole spices', 'Turmeric & coriander garnish', 'Served with pickle & papad'],
    availability: 'Evening/Night',
    tags: ['Night Dish', 'Special', 'Comfort Food']
  },
  {
    slug: 'ukkad-shangule',
    title: 'Ukkad Shangule',
    category: 'Night Dishes',
    price: 70,
    inStock: true,
    image: '/images/thalipith.png',
    overview: 'Traditional Maharashtrian steamed rice flour dumplings — light, healthy and deeply satisfying.',
    details: ['Soft steamed rice flour dumplings', 'Served with coconut chutney', 'Pure ghee drizzle', 'Traditional Marathi recipe'],
    availability: 'Evening/Night',
    tags: ['Night Dish', 'Traditional', 'Light']
  },
  {
    slug: 'varan-phala',
    title: 'Varan Phala',
    category: 'Night Dishes',
    price: 90,
    inStock: true,
    image: '/images/thali.png',
    overview: 'Rustic wheat flour pieces slow-cooked in a lentil gravy — the ultimate Maharashtrian comfort food.',
    details: ['Handmade wheat phala dumplings', 'Simmered in toor dal varan', 'Ghee & lemon tadka', 'Classic Marathi soul food'],
    availability: 'Evening/Night',
    tags: ['Night Dish', 'Special', 'Traditional']
  }
];


export const specialtyImages = [
  {
    src: '/images/poha.png', // Modak / Sweets
    alt: 'Ukadiche Modak',
    size: 'h-48'
  },
  {
    src: '/images/thalipith.png', // Samosa / Snacks
    alt: 'Crispy Kothimbir Vadi',
    size: 'h-64'
  },
  {
    src: '/images/paratha.png', // Chutneys & Spices
    alt: 'Traditional Puran Poli',
    size: 'h-full'
  }
];

export const specialtyCards = [
  {
    title: 'Ukadiche Modak',
    text: 'Steamed rice flour dumplings stuffed with fresh grated coconut & organic jaggery.',
    label: 'Signature Sweet'
  },
  {
    title: 'Puran Poli',
    text: 'Griddle-baked sweet flatbread stuffed with aromatic chana dal and nutmeg.',
    label: 'Festive Delight'
  },
  {
    title: 'Kothimbir Vadi',
    text: 'Crispy, steamed & fried coriander cakes tempered with mustard seeds and sesame.',
    label: 'Tea-time Classic'
  },
  {
    title: 'Alu Vadi',
    text: 'Pinwheeled colocasia leaves smeared with spiced gram flour paste, steamed & fried.',
    label: 'Traditional Snack'
  }
];

export const orderRules = [
  {
    step: '1',
    text: 'Please notify one day in advance for bulk orders.'
  },
  {
    step: '2',
    text: 'Orders will be finalized after advance payment.'
  },
  {
    step: '3',
    text: 'Monthly Mess available - Get daily homestyle meals delivered at your doorstep.'
  },
  {
    step: '4',
    text: 'Home Delivery available for bulk tiffin orders in one area - Free for orders above 500 Rs.'
  }
];

