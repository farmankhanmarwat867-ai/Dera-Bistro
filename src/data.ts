/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from './types';

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Specialties' },
  { id: 'beef-burgers', label: 'Beef Burgers' },
  { id: 'chicken-burgers', label: 'Chicken Burgers' },
  { id: 'pizza', label: 'Royal & Traditional Pizza' },
  { id: 'sides', label: 'Wings & Loaded Fries' },
  { id: 'wraps-sandwiches', label: 'Wraps & Sandwiches' },
  { id: 'drinks-shakes', label: 'Drinks, Juices & Shakes' },
  { id: 'desi-bbq', label: 'Desi Favourites & BBQ' },
];

export const GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    caption: 'Cozy Family Seating Ambience'
  },
  {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    caption: 'Flame-Grilled Bistro Special Burger'
  },
  {
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    caption: 'Fresh Stone-Oven Baked Pizzas'
  },
  {
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    caption: 'Premium Casual Dining Atmosphere'
  },
  {
    url: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80',
    caption: 'Golden Crispy Sizzling Wings'
  },
  {
    url: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
    caption: 'Chilled Mocktails & Fresh Juices'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // A) BEEF BURGERS
  {
    id: 'b1',
    name: 'Jalapeno Beef Burger',
    category: 'beef-burgers',
    categoryLabel: 'Beef Burgers',
    type: 'burgers',
    price: { single: 549, double: 649 },
    description: 'Grilled premium beef patty layered with melted cheese, pickled jalapenos, and spicy chef sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'b2',
    name: 'Mushroom Beef Burger',
    category: 'beef-burgers',
    categoryLabel: 'Beef Burgers',
    type: 'burgers',
    price: { single: 549, double: 649 },
    description: 'Sizzling beef patty smothered in rich creamy mushroom sauce, melted cheese, and caramelized onions.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'b3',
    name: 'Dera Fusion Beef Burger',
    category: 'beef-burgers',
    categoryLabel: 'Beef Burgers',
    type: 'burgers',
    price: { single: 549, double: 649 },
    description: 'Infused local spices in a flame-grilled beef patty, custom relishes, and fresh house mayo.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'b4',
    name: 'Beast Beef Burger',
    category: 'beef-burgers',
    categoryLabel: 'Beef Burgers',
    type: 'burgers',
    price: 699,
    description: 'Giant flame-grilled beef patty, double melted cheddar, gold leaf crispy onion rings, and smokey BBQ sauce.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'b5',
    name: 'Monster Beef Burger',
    category: 'beef-burgers',
    categoryLabel: 'Beef Burgers',
    type: 'burgers',
    price: 799,
    description: 'Dera Bistro ultimate monster beef creation, loaded with triple cheddar cheese and layered bistro sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },

  // B) CHICKEN BURGERS
  {
    id: 'cb1',
    name: 'Jalapeno Chicken Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: { single: 499, double: 599 },
    description: 'Crispy fried chicken breast, spicy pickled jalapenos, molten cheddar, and special fiery ranch.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'cb2',
    name: 'Mushroom Chicken Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: { single: 499, double: 599 },
    description: 'Premium grilled chicken breast topped with forest mushroom sauce and melted swiss cheese.',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'cb3',
    name: 'Legendary Zinger Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: { single: 499, double: 599 },
    description: 'Our signature crispy golden-fried chicken thigh, seasoned iceberg, and double cream mayonnaise.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'cb4',
    name: 'Dera Fusion Chicken Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: 599,
    description: 'Fused grill chicken patty, premium green herb drizzle, crispy onion crowns, and cheese.',
    image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'cb5',
    name: 'Beast Chicken Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: 649,
    description: 'Flame grilled double chicken breast fillet with smokey BBQ marinade, cheese, and crunchy lettuce.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'cb6',
    name: 'Monster Chicken Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Chicken Burgers',
    type: 'burgers',
    price: 749,
    description: 'Double golden-fried chicken breast, signature cheese blend, premium ranch sauce, and house pickle.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80'
  },

  // C) BISTRO SPECIAL BURGER
  {
    id: 'sb1',
    name: 'Bistro Special Burger',
    category: 'chicken-burgers',
    categoryLabel: 'Bistro Special',
    type: 'burgers',
    price: 899,
    description: 'Ultimate Masterpiece: Double chicken & beef premium patties, double cheddar cheese, secret house recipe sauce, and garden-fresh toppings.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },

  // D) FRIES
  {
    id: 'f1',
    name: 'Plain Salted Fries',
    category: 'sides',
    categoryLabel: 'Sides & Fries',
    type: 'sides',
    price: 249,
    description: 'Golden-crisp premium potatoes perfectly tossed with fine sea salt.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'f2',
    name: 'Garlic Mayo Fries',
    category: 'sides',
    categoryLabel: 'Sides & Fries',
    type: 'sides',
    price: 299,
    description: 'Golden fries drizzled with hand-crafted creamy garlic mayonnaise.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'f3',
    name: 'Bistro Loaded Fries',
    category: 'sides',
    categoryLabel: 'Sides & Fries',
    type: 'sides',
    price: 499,
    description: 'Loaded with signature warm cheese sauce, diced grilled chicken breast, spicy jalapenos, and green onions.',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },

  // E) WINGS
  {
    id: 'w1',
    name: 'Smoky BBQ Wings',
    category: 'sides',
    categoryLabel: 'Wings',
    type: 'sides',
    price: 499,
    description: '6 pieces of tender wings flame-tossed in custom sweet & smokey woodfire BBQ sauce.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'w2',
    name: 'Golden Crunchy Wings',
    category: 'sides',
    categoryLabel: 'Wings',
    type: 'sides',
    price: 499,
    description: '6 pieces of classic extra-crispy flour batter chicken wings served with delicious sweet chili dip.',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'w3',
    name: 'Tangy Chilli Wings',
    category: 'sides',
    categoryLabel: 'Wings',
    type: 'sides',
    price: 499,
    description: '6 pieces of hot wings glazed with fiery house pepper sauce and a sweet squeeze of lime.',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80'
  },

  // F) WRAPS
  {
    id: 'wr1',
    name: 'Flame Chicken Wrap',
    category: 'wraps-sandwiches',
    categoryLabel: 'Wraps & Sandwiches',
    type: 'wraps-sandwiches',
    price: 449,
    description: 'Warm flour tortilla wrap stuffed with roasted chicken, sweet bell peppers, and creamy garlic yogurt sauce.',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'wr2',
    name: 'Fiesta Beef Wrap',
    category: 'wraps-sandwiches',
    categoryLabel: 'Wraps & Sandwiches',
    type: 'wraps-sandwiches',
    price: 449,
    description: 'Flour wrap with grilled seasoned beef slices, white sweet onions, and standard southwest sauce.',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'wr3',
    name: 'Zinger Wrap',
    category: 'wraps-sandwiches',
    categoryLabel: 'Wraps & Sandwiches',
    type: 'wraps-sandwiches',
    price: 449,
    description: 'Legendary crunchy golden zinger breast pieces wrapped with shredded cheese, crispy lettuce, and seasoned mayo.',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80'
  },

  // G) SANDWICHES
  {
    id: 'sw1',
    name: 'Loaded Bistro Sandwich',
    category: 'wraps-sandwiches',
    categoryLabel: 'Wraps & Sandwiches',
    type: 'wraps-sandwiches',
    price: 499,
    description: 'Golden grilled sourdough sandwich loaded with fajita chicken breast, hot mozzarella cheese, and rich garlic aioli.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'sw2',
    name: 'Double Decker Club Sandwich',
    category: 'wraps-sandwiches',
    categoryLabel: 'Wraps & Sandwiches',
    type: 'wraps-sandwiches',
    price: 549,
    description: 'Triple layered classic sandwich packed with seasoned chicken breast, cheese, golden fried egg, crispy greens, and fresh tomatoes.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },

  // I) ROYAL PIZZA
  {
    id: 'pz_r1',
    name: 'Royal Italian Pizza',
    category: 'pizza',
    categoryLabel: 'Royal Pizza',
    type: 'pizza',
    price: { medium: 1390, large: 2090, xl: 2490 },
    description: 'Premium Italian crust pizza topped with double pepperoni, juicy ground beef, fresh bell peppers, and royal cheese blend.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pz_r2',
    name: 'Crown Crust Pizza',
    category: 'pizza',
    categoryLabel: 'Royal Pizza',
    type: 'pizza',
    price: { medium: 1390, large: 2090, xl: 2490 },
    description: 'Indulgent crown-shaped crust filled with seasoned chicken tikka chunks and rich cheese-stuffed edges.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'pz_r3',
    name: 'Kabab Stuffer Pizza',
    category: 'pizza',
    categoryLabel: 'Royal Pizza',
    type: 'pizza',
    price: { medium: 1390, large: 2090, xl: 2490 },
    description: 'Traditional look with seekh kababs baked directly into the crust rim, topped with malai boti and signature red sauce.',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pz_r4',
    name: 'Cheese Chicken Stuffer',
    category: 'pizza',
    categoryLabel: 'Royal Pizza',
    type: 'pizza',
    price: { medium: 1390, large: 2090, xl: 2490 },
    description: 'Rich pizza pie loaded with double layers of spiced chicken breasts, rich mozzarella, and customized cheddar stuffing.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
  },

  // J) TRADITIONAL PIZZA
  {
    id: 'pz_t1',
    name: 'Traditional Chicken Tikka Pizza',
    category: 'pizza',
    categoryLabel: 'Traditional Pizza',
    type: 'pizza',
    price: { small: 530, medium: 1190, large: 1650, xl: 2190 },
    description: 'Spiced traditional chicken tikka cubes, white onions, custom green peppers, and rich mozzarella cheese layers.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pz_t2',
    name: 'Traditional Chicken Fajita Pizza',
    category: 'pizza',
    categoryLabel: 'Traditional Pizza',
    type: 'pizza',
    price: { small: 530, medium: 1190, large: 1650, xl: 2190 },
    description: 'Authentic Fajita seasoned chicken, crispy sweet peppers, red onions, and seasoned tomato glaze.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'pz_t3',
    name: 'Traditional Chicken Supreme Pizza',
    category: 'pizza',
    categoryLabel: 'Traditional Pizza',
    type: 'pizza',
    price: { small: 530, medium: 1190, large: 1650, xl: 2190 },
    description: 'Loaded with chicken chunks, premium black olives, mushroom caps, bell peppers, and oregano sprinkles.',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },

  // K) SPECIALITY PIZZA
  {
    id: 'pz_s1',
    name: 'Bistro Special Pizza',
    category: 'pizza',
    categoryLabel: 'Speciality Pizza',
    type: 'pizza',
    price: { small: 620, medium: 1250, large: 1800, xl: 2260 },
    description: 'The house centerpiece! Loaded with special seekh kabab chops, tikka bits, mushrooms, black olives, and cheese burst layer.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'pz_s2',
    name: 'Malai Boti Pizza',
    category: 'pizza',
    categoryLabel: 'Speciality Pizza',
    type: 'pizza',
    price: { small: 620, medium: 1250, large: 1800, xl: 2260 },
    description: 'Extremely creamy malai boti chicken chunks, mild white onions, customized drizzle of garlic cream sauce.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'pz_s3',
    name: 'Super Supreme Pizza',
    category: 'pizza',
    categoryLabel: 'Speciality Pizza',
    type: 'pizza',
    price: { small: 620, medium: 1250, large: 1800, xl: 2260 },
    description: 'Supreme compilation of chicken chunks, juicy pepperoni slices, double cheese, mushrooms, and rich herb drizzle.',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=80'
  },

  // H) DEALS
  {
    id: 'dl1',
    name: 'Dera Deal For 2',
    category: 'all',
    categoryLabel: 'Premium Meal Deals',
    type: 'deals',
    price: 999,
    description: 'Any 2 single beef or chicken burgers + 1 Basket of crispy french fries + 345 ml Next Cola.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'dl2',
    name: 'Dera Deal For 3',
    category: 'all',
    categoryLabel: 'Premium Meal Deals',
    type: 'deals',
    price: 1499,
    description: '1 Double beef/chicken burger + Any 2 Single burgers + Basket of fries + 1 Litre Next Cola.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dl3',
    name: 'Dera Deal For 4',
    category: 'all',
    categoryLabel: 'Premium Meal Deals',
    type: 'deals',
    price: 1999,
    description: 'Any 2 Double burgers + Any 2 Single burgers + Golden Fries + 1.5 Litre Next Cola.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'dl4',
    name: 'Dera Family Deal For 5',
    category: 'all',
    categoryLabel: 'Premium Meal Deals',
    type: 'deals',
    price: 2399,
    description: '3 Double burgers + 2 Single burgers + Large Fries Basket + 1.5 Litre Next Cola.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80'
  },

  // M) MOCKTAILS & FRESH DRINKS
  {
    id: 'dr1',
    name: 'Pina Colada Mocktail',
    category: 'drinks-shakes',
    categoryLabel: 'Drinks & Mocktails',
    type: 'drinks',
    price: 399,
    description: 'Smooth and creamy blend of coconut milk, sweet pineapple juice, and crushed ice.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dr2',
    name: 'Mint Margarita Mocktail',
    category: 'drinks-shakes',
    categoryLabel: 'Drinks & Mocktails',
    type: 'drinks',
    price: 149,
    description: 'Super-refreshing ice cold blend of fresh mint leaves, lemon juice, and fine carbonated fizz.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'dr3',
    name: 'Fresh Peach Juice',
    category: 'drinks-shakes',
    categoryLabel: 'Fresh Juices',
    type: 'drinks',
    price: 199,
    description: '100% freshly pressed peach pulp, served icy cold.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dr4',
    name: 'Falsa Summer Juice',
    category: 'drinks-shakes',
    categoryLabel: 'Fresh Juices',
    type: 'drinks',
    price: 199,
    description: 'Traditional wild berry Falsa juice, tangy-sweet absolute thirst quencher.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dr5',
    name: 'Thick Oreo Shake',
    category: 'drinks-shakes',
    categoryLabel: 'Gourmet Shakes',
    type: 'drinks',
    price: 249,
    description: 'Delicious blend of Oreo chocolate cookies, dairy milk, vanilla ice cream, and whipped cream topping.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  },
  {
    id: 'dr6',
    name: 'Peanut Butter Shake',
    category: 'drinks-shakes',
    categoryLabel: 'Gourmet Shakes',
    type: 'drinks',
    price: 399,
    description: 'Gourmet thick milkshake with savory peanut butter cream, roasted almonds, and salted caramel glaze.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dr7',
    name: 'Date & Almond Shake',
    category: 'drinks-shakes',
    categoryLabel: 'Gourmet Shakes',
    type: 'drinks',
    price: 249,
    description: 'High energy natural blend of premium local dates, ground almonds, and rich milk cream.',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'dr8',
    name: 'Clay-Pot Tandoori Tea',
    category: 'drinks-shakes',
    categoryLabel: 'Hot Drinks',
    type: 'drinks',
    price: 149,
    description: 'Aromatic milk tea prepared in red-hot charcoal tandoori clay pots, resulting in exceptional smokey tones.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
    isBestSeller: true
  }
];
