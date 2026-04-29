// Syntara Product & Category Seed Data — used as fallback when API is unavailable

export const categories = [
  { id: 1, name: 'Crochet & Textiles', icon: '🧺', description: 'Tote bags, Amigurumi toys, Coasters', count: 2, image: 'https://granmade.in/cdn/shop/files/0a69c8_968c379c77204612810876217e731489_mv2.jpg?v=1715831910&width=2000' },
  { id: 2, name: 'Pressed Flower Art', icon: '🌸', description: 'Name frames, Bookmarks, Wedding preservation', count: 2, image: 'https://i.etsystatic.com/25926642/r/il/3dd7aa/2659854302/il_570xN.2659854302_7vsv.jpg' },
  { id: 3, name: 'Pottery & Clay', icon: '🪴', description: 'Planters, Mugs, Clay lamps', count: 2, image: 'https://placehold.co/600x400/F5F5DC/D4AF37?text=Artisan+Pottery' },
  { id: 4, name: 'Candles & Lamps', icon: '🕯️', description: 'Soy candles, Name candles, Sculpted lamps', count: 1, image: 'https://placehold.co/600x400/F5F5DC/E2725B?text=Scented+Candles' },
  { id: 5, name: 'Custom Jewelry', icon: '💎', description: 'Birthflower jewelry, Resin earrings, Bracelets', count: 2, image: 'https://placehold.co/600x400/F5F5DC/B2AC88?text=Custom+Jewelry' },
  { id: 6, name: 'Gift Boxes', icon: '🎁', description: 'Anniversary kits, Self-care hampers, Build-Your-Own', count: 1, image: 'https://placehold.co/600x400/F5F5DC/D4AF37?text=Curated+Gift+Boxes' },
  { id: 7, name: 'Name Wall Art', icon: '🪧', description: 'Name boards, Neon signs, Quote frames', count: 1, image: 'https://placehold.co/600x400/F5F5DC/E2725B?text=Wall+Art' },
  { id: 8, name: 'Memory Kits', icon: '📔', description: 'Scrapbooks, Memory boxes, Open When kits', count: 1, image: 'https://placehold.co/600x400/F5F5DC/B2AC88?text=Memory+Kits' },
];

const seededImage = (name) => `https://picsum.photos/seed/${encodeURIComponent(name)}/400/300`;

export const products = [
  {
    id: 1, name: 'Crochet Tote Bag', description: 'Handwoven tote bag with artisan patterns, perfect for everyday use. Made with premium cotton yarn in a variety of warm, neutral tones.',
    category: 'Crochet & Textiles', price: 799, is_customizable: false, occasion: 'Birthday', stock: 50, emoji: '🧺',
    image_url: 'https://granmade.in/cdn/shop/files/0a69c8_968c379c77204612810876217e731489_mv2.jpg?v=1715831910', leadTime: '5-7 days',
  },
  {
    id: 2, name: 'Name Frame — Pressed Flower', description: 'Personalized name frame with real pressed flowers. Each frame is handcrafted with genuine pressed wildflowers arranged around your chosen name.',
    category: 'Pressed Flower Art', price: 1299, is_customizable: true, occasion: 'Anniversary', stock: 30, emoji: '🌸',
    image: 'https://i.etsystatic.com/25926642/r/il/3dd7aa/2659854302/il_570xN.2659854302_7vsv.jpg', leadTime: '7-10 days',
    customOptions: [
      { name: 'Custom Name Text', type: 'text', maxLength: 20, cost: 0 },
      { name: 'Gold Leaf Border', type: 'addon', cost: 200 },
      { name: 'Premium Frame', type: 'addon', cost: 350 },
    ],
  },
  {
    id: 3, name: 'Mini Clay Planter', description: 'Hand-shaped mini planter in earthy tones. Each piece is uniquely crafted and glazed with food-safe materials.',
    category: 'Pottery & Clay', price: 599, is_customizable: false, occasion: 'Housewarming', stock: 40, emoji: '🪴',
    image: 'https://mypoppet.com.au/makes/mp-content/uploads/2017/07/mini-planter-featured.jpg', leadTime: '5-7 days',
  },
  {
    id: 4, name: 'Soy Candle — Custom Name', description: 'Natural soy wax candle with personalized label. Choose from lavender, vanilla, sandalwood, or rose scents.',
    category: 'Candles & Lamps', price: 499, is_customizable: true, occasion: 'Birthday', stock: 60, emoji: '🕯️',
    image_url: 'https://i.etsystatic.com/28833094/r/il/3d40e3/3276211242/il_570xN.3276211242_h1rh.jpg', leadTime: '3-5 days',
    customOptions: [
      { name: 'Label Name', type: 'text', maxLength: 15, cost: 0 },
      { name: 'Gift Wrap', type: 'addon', cost: 100 },
    ],
  },
  {
    id: 5, name: 'Birthflower Bracelet', description: 'Delicate bracelet featuring your birth month flower. Sterling silver with enamel flower charm.',
    category: 'Custom Jewelry', price: 999, is_customizable: true, occasion: 'Birthday', stock: 35, emoji: '💎',
    image_url: 'https://i.etsystatic.com/54921978/r/il/e30f87/7308256382/il_fullxfull.7308256382_mg9s.jpg', leadTime: '7-10 days',
    customOptions: [
      { name: 'Birth Month', type: 'select', options: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], cost: 0 },
      { name: 'Engraved Name', type: 'text', maxLength: 10, cost: 150 },
    ],
  },
  {
    id: 6, name: 'Amigurumi Toy', description: 'Hand-crocheted stuffed animal toy. Made with hypoallergenic cotton, safe for children of all ages.',
    category: 'Crochet & Textiles', price: 1199, is_customizable: true, occasion: 'Baby Shower', stock: 25, emoji: '🧸',
    image_url: 'https://static.wixstatic.com/media/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png/v1/fill/w_568,h_568,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png', leadTime: '7-10 days',
    customOptions: [
      { name: 'Animal Type', type: 'select', options: ['Bear', 'Bunny', 'Cat', 'Dog', 'Elephant'], cost: 0 },
      { name: 'Name Tag', type: 'text', maxLength: 12, cost: 100 },
    ],
  },
  {
    id: 7, name: 'Initial Bookmark', description: 'Pressed flower bookmark with custom initial. Laminated for durability with real wildflowers.',
    category: 'Pressed Flower Art', price: 349, is_customizable: true, occasion: 'Graduation', stock: 80, emoji: '🔖',
    image_url: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT3AcJ7d7qZoFEVJK0DSF0Xc1hoXYCtHyNCs9NRXg7O1utY6jxWDarJphCxDNp4pOkpxgiSNnn_DiyN7-n82yJfb6YfQA1vedJSH_kF2vSpRysSZCrdJ6u9O5I', leadTime: '3-5 days',
    customOptions: [
      { name: 'Initial Letter', type: 'text', maxLength: 1, cost: 0 },
    ],
  },
  {
    id: 8, name: 'Aesthetic Mug', description: 'Hand-painted ceramic mug with unique glaze. Dishwasher and microwave safe, holds 350ml.',
    category: 'Pottery & Clay', price: 699, is_customizable: true, occasion: 'Self-care', stock: 45, emoji: '☕',
    image_url: 'https://flyingcarts.in/cdn/shop/files/blue_bow_mug_1922.jpg?v=1748001384&width=1946', leadTime: '5-7 days',
    customOptions: [
      { name: 'Custom Quote', type: 'text', maxLength: 30, cost: 0 },
      { name: 'Gold Rim', type: 'addon', cost: 150 },
    ],
  },
  {
    id: 9, name: 'Self-Care Hamper', description: 'Curated gift hamper with artisan self-care products including soap, candle, bath salts, and a handmade pouch.',
    category: 'Gift Boxes', price: 2499, is_customizable: false, occasion: 'Birthday', stock: 20, emoji: '🎁',
    image_url: 'https://m.media-amazon.com/images/I/913gcC0bozL.jpg', leadTime: '3-5 days', giftFriendly: true,
  },
  {
    id: 10, name: 'Resin Earrings', description: 'Handcrafted resin earrings with dried flower inlay. Hypoallergenic hooks, lightweight and elegant.',
    category: 'Custom Jewelry', price: 449, is_customizable: false, occasion: 'Anniversary', stock: 55, emoji: '✨',
    image_url: 'https://thevintagesnob.in/cdn/shop/files/alicia-earrings-floral-resin-handcrafted-detail.jpg?v=1768726377&width=1445', leadTime: '3-5 days', giftFriendly: true,
  },
  {
    id: 11, name: 'Custom Name Board', description: 'Laser-cut wooden name board with floral accents. Available in birch, walnut, or painted white.',
    category: 'Name Wall Art', price: 1599, is_customizable: true, occasion: 'Housewarming', stock: 15, emoji: '🪧',
    image_url: 'https://cdn.shopify.com/s/files/1/0941/2500/products/Business_Sign_for_Interior_Designers_Hanging_Wooden_Sign_2_1200x.jpg?v=1575931985', leadTime: '10-14 days',
    customOptions: [
      { name: 'Name Text', type: 'text', maxLength: 15, cost: 0 },
      { name: 'Wood Type', type: 'select', options: ['Birch', 'Walnut', 'Painted White'], cost: 0 },
      { name: 'LED Backlight', type: 'addon', cost: 400 },
    ],
  },
  {
    id: 12, name: 'Memory Scrapbook', description: 'Handbound scrapbook with decorated pages. Includes 40 pages with pockets, envelopes, and photo corners.',
    category: 'Memory Kits', price: 1899, is_customizable: true, occasion: 'Anniversary', stock: 20, emoji: '📔',
    image_url: 'https://i.ytimg.com/vi/Z__lg4q3dyU/maxresdefault.jpg', leadTime: '7-10 days',
    customOptions: [
      { name: 'Cover Text', type: 'text', maxLength: 25, cost: 0 },
      { name: 'Photo Printing (10 Photos)', type: 'addon', cost: 300 },
      { name: 'Velvet Cover Upgrade', type: 'addon', cost: 250 },
    ],
  },
];

export const occasions = ['Birthday', 'Anniversary', 'Housewarming', 'Baby Shower', 'Graduation', 'Self-care'];

export const boxOptions = [
  { id: 'wooden', name: 'Wooden Box', icon: '🪵', description: 'Premium hand-finished wooden gift box with brass clasp', maxItems: 3, image: seededImage('Wooden Gift Box') },
  { id: 'cardboard', name: 'Matte Cardboard', icon: '📦', description: 'Elegant matte-finish cardboard box with ribbon tie', maxItems: 4, image: seededImage('Matte Gift Box') },
  { id: 'eco', name: 'Eco-Friendly', icon: '🌿', description: 'Sustainable recycled material box with jute wrap', maxItems: 5, image: seededImage('Eco Friendly Gift Box') },
];

export const ribbonColors = [
  { name: 'Terracotta', color: '#E2725B' },
  { name: 'Sage', color: '#B2AC88' },
  { name: 'Gold', color: '#D4AF37' },
  { name: 'Mauve', color: '#B4838D' },
  { name: 'Espresso', color: '#3D2B1F' },
];
