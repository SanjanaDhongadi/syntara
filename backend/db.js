const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'syntara',
  user: process.env.DB_USER || 'syntara',
  password: process.env.DB_PASSWORD || 'syntara123',
});

async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL, created_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, description TEXT, category TEXT NOT NULL,
        price NUMERIC NOT NULL, is_customizable BOOLEAN DEFAULT false, occasion TEXT,
        stock INT DEFAULT 50, image_url TEXT
      );
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY, user_id INT REFERENCES users(id), product_id INT REFERENCES products(id),
        customization JSONB, total_price NUMERIC NOT NULL, status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS gift_box_orders (
        id SERIAL PRIMARY KEY, user_id INT REFERENCES users(id), box_size TEXT NOT NULL,
        item_ids INT[], note TEXT, ribbon_color TEXT, status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    const { rows } = await client.query('SELECT COUNT(*) FROM products');
    if (parseInt(rows[0].count) === 0) {
      await client.query(`
        INSERT INTO products (id, name, description, category, price, is_customizable, occasion, stock, image_url) VALUES
        (1, 'Crochet Tote Bag', 'Handwoven tote bag with artisan patterns', 'Crochet & Textiles', 799, false, 'Birthday', 50,'https://granmade.in/cdn/shop/files/0a69c8_968c379c77204612810876217e731489_mv2.jpg?v=1715831910'),
        (2, 'Name Frame — Pressed Flower', 'Personalized name frame with real pressed flowers', 'Pressed Flower Art', 1299, true, 'Anniversary', 30, 'https://i.etsystatic.com/25926642/r/il/3dd7aa/2659854302/il_570xN.2659854302_7vsv.jpg'),
        (3, 'Mini Clay Planter', 'Hand-shaped mini planter in earthy tones', 'Pottery & Clay', 599, false, 'Housewarming', 40, 'https://mypoppet.com.au/makes/mp-content/uploads/2017/07/mini-planter-featured.jpg'),
        (4, 'Soy Candle — Custom Name', 'Natural soy wax candle with personalized label', 'Candles & Lamps', 499, true, 'Birthday', 60, 'https://i.etsystatic.com/28833094/r/il/3d40e3/3276211242/il_570xN.3276211242_h1rh.jpg'),
        (5, 'Birthflower Bracelet', 'Delicate bracelet featuring your birth month flower', 'Custom Jewelry', 999, true, 'Birthday', 35, 'https://i.etsystatic.com/54921978/r/il/e30f87/7308256382/il_fullxfull.7308256382_mg9s.jpg'),
        (6, 'Amigurumi Toy', 'Hand-crocheted stuffed animal toy', 'Crochet & Textiles', 1199, true, 'Baby Shower', 25, 'https://static.wixstatic.com/media/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png/v1/fill/w_568,h_568,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png'),
        (7, 'Initial Bookmark', 'Pressed flower bookmark with custom initial', 'Pressed Flower Art', 349, true, 'Graduation', 80, 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT3AcJ7d7qZoFEVJK0DSF0Xc1hoXYCtHyNCs9NRXg7O1utY6jxWDarJphCxDNp4pOkpxgiSNnn_DiyN7-n82yJfb6YfQA1vedJSH_kF2vSpRysSZCrdJ6u9O5I'),
        (8, 'Aesthetic Mug', 'Hand-painted ceramic mug with unique glaze', 'Pottery & Clay', 699, true, 'Self-care', 45, 'https://flyingcarts.in/cdn/shop/files/blue_bow_mug_1922.jpg?v=1748001384&width=1946'),
        (9, 'Self-Care Hamper', 'Curated gift hamper with artisan self-care products', 'Gift Boxes', 2499, false, 'Birthday', 20, 'https://m.media-amazon.com/images/I/913gcC0bozL.jpg'),
        (10, 'Resin Earrings', 'Handcrafted resin earrings with dried flower inlay', 'Custom Jewelry', 449, false, 'Anniversary', 55, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlrwoCgzJcoYGDSK98g0tqdAuczmZ3Yi0zlA&s'),
        (11, 'Custom Name Board', 'Laser-cut wooden name board with floral accents', 'Name-Based Wall Art', 1599, true, 'Housewarming', 15, 'https://cdn.shopify.com/s/files/1/0941/2500/products/Business_Sign_for_Interior_Designers_Hanging_Wooden_Sign_2_1200x.jpg?v=1575931985'),
        (12, 'Memory Scrapbook', 'Handbound scrapbook with decorated pages', 'Memory Preservation', 1899, true, 'Anniversary', 20, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1VboHEmSctWwUtjX0_iTh4ySrA9SbvT1ZfA&s')
        ON CONFLICT (id) DO NOTHING;
      `);
      await client.query("SELECT setval('products_id_seq', 12, true);");
      console.log('📦 Seeded 12 products');
    }

    await client.query(`
      UPDATE products
      SET image_url = CASE id
        WHEN 1 THEN 'https://granmade.in/cdn/shop/files/0a69c8_968c379c77204612810876217e731489_mv2.jpg?v=1715831910'
        WHEN 2 THEN 'https://i.etsystatic.com/25926642/r/il/3dd7aa/2659854302/il_570xN.2659854302_7vsv.jpg'
        WHEN 3 THEN 'https://mypoppet.com.au/makes/mp-content/uploads/2017/07/mini-planter-featured.jpg'
        WHEN 4 THEN 'https://i.etsystatic.com/28833094/r/il/3d40e3/3276211242/il_570xN.3276211242_h1rh.jpg'
        WHEN 5 THEN 'https://i.etsystatic.com/54921978/r/il/e30f87/7308256382/il_fullxfull.7308256382_mg9s.jpg'
        WHEN 6 THEN 'https://static.wixstatic.com/media/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png/v1/fill/w_568,h_568,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3b4120_7a02e01752eb49f681c771e89f49a09b~mv2.png'
        WHEN 7 THEN 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT3AcJ7d7qZoFEVJK0DSF0Xc1hoXYCtHyNCs9NRXg7O1utY6jxWDarJphCxDNp4pOkpxgiSNnn_DiyN7-n82yJfb6YfQA1vedJSH_kF2vSpRysSZCrdJ6u9O5I'
        WHEN 8 THEN 'https://flyingcarts.in/cdn/shop/files/blue_bow_mug_1922.jpg?v=1748001384&width=1946'
        WHEN 9 THEN 'https://m.media-amazon.com/images/I/913gcC0bozL.jpg'
        WHEN 10 THEN 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlrwoCgzJcoYGDSK98g0tqdAuczmZ3Yi0zlA&s'
        WHEN 11 THEN 'https://cdn.shopify.com/s/files/1/0941/2500/products/Business_Sign_for_Interior_Designers_Hanging_Wooden_Sign_2_1200x.jpg?v=1575931985'
        WHEN 12 THEN 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1VboHEmSctWwUtjX0_iTh4ySrA9SbvT1ZfA&s'
        ELSE image_url
      END
      WHERE id IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);
    `);
  } finally {
    client.release();
  }
}

module.exports = { pool, initDB };
