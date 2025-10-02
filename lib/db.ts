import { sql } from '@vercel/postgres'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  original_price?: number
  category_id: number
  image_url: string
  rating: number
  reviews_count: number
  in_stock: boolean
  created_at: Date
}

export interface Category {
  id: number
  name: string
  slug: string
  icon: string
  image_url: string
  created_at: Date
}

export interface Order {
  id: number
  customer_name: string
  customer_email: string
  total_amount: number
  status: string
  created_at: Date
}

export interface OrderItem {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
}

export async function createTables() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        icon VARCHAR(100),
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        original_price DECIMAL(10,2),
        category_id INTEGER REFERENCES categories(id),
        image_url TEXT,
        rating DECIMAL(3,2) DEFAULT 0,
        reviews_count INTEGER DEFAULT 0,
        in_stock BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        customer_email VARCHAR(255) NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    await sql`
      CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INTEGER REFERENCES orders(id),
        product_id INTEGER REFERENCES products(id),
        quantity INTEGER NOT NULL,
        price DECIMAL(10,2) NOT NULL
      )
    `

    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

export async function seedData() {
  try {
    await sql`
      INSERT INTO categories (name, slug, icon, image_url) VALUES
      ('Home Essentials', 'home-essentials', 'Home', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'),
      ('Personal Care', 'personal-care', 'Heart', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop'),
      ('Kitchen & Dining', 'kitchen-dining', 'ChefHat', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'),
      ('Electronics', 'electronics', 'Smartphone', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'),
      ('Health & Wellness', 'health-wellness', 'Shield', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop')
      ON CONFLICT (slug) DO NOTHING
    `

    await sql`
      INSERT INTO products (name, description, price, original_price, category_id, image_url, rating, reviews_count) VALUES
      ('Premium Coffee Maker', 'Professional grade coffee maker with programmable features', 89.99, 119.99, 3, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop', 4.8, 124),
      ('Organic Face Moisturizer', 'Natural ingredients for healthy, glowing skin', 24.99, null, 2, 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop', 4.9, 89),
      ('Wireless Bluetooth Earbuds', 'High-quality sound with noise cancellation', 79.99, 99.99, 4, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop', 4.7, 203),
      ('Stainless Steel Water Bottle', 'Insulated bottle keeps drinks cold for 24 hours', 19.99, null, 1, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', 4.6, 156),
      ('Essential Oil Diffuser', 'Ultrasonic aromatherapy diffuser with LED lights', 34.99, 49.99, 5, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', 4.8, 78)
      ON CONFLICT DO NOTHING
    `

    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

// Products
export async function getProducts(limit = 20, categoryId?: number) {
  try {
    const query = categoryId 
      ? sql`SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id WHERE p.category_id = ${categoryId} AND p.in_stock = true ORDER BY p.created_at DESC LIMIT ${limit}`
      : sql`SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id WHERE p.in_stock = true ORDER BY p.created_at DESC LIMIT ${limit}`
    
    const { rows } = await query
    return { success: true, products: rows }
  } catch (error) {
    return { success: false, error }
  }
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at'>) {
  try {
    const { rows } = await sql`
      INSERT INTO products (name, description, price, original_price, category_id, image_url, rating, reviews_count, in_stock)
      VALUES (${product.name}, ${product.description}, ${product.price}, ${product.original_price}, ${product.category_id}, ${product.image_url}, ${product.rating}, ${product.reviews_count}, ${product.in_stock})
      RETURNING *
    `
    return { success: true, product: rows[0] }
  } catch (error) {
    return { success: false, error }
  }
}

export async function updateProduct(id: number, product: Partial<Product>) {
  try {
    const { rows } = await sql`
      UPDATE products 
      SET name = COALESCE(${product.name}, name),
          description = COALESCE(${product.description}, description),
          price = COALESCE(${product.price}, price),
          original_price = COALESCE(${product.original_price}, original_price),
          category_id = COALESCE(${product.category_id}, category_id),
          image_url = COALESCE(${product.image_url}, image_url),
          in_stock = COALESCE(${product.in_stock}, in_stock)
      WHERE id = ${id}
      RETURNING *
    `
    return { success: true, product: rows[0] }
  } catch (error) {
    return { success: false, error }
  }
}

export async function deleteProduct(id: number) {
  try {
    await sql`DELETE FROM products WHERE id = ${id}`
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

// Categories
export async function getCategories() {
  try {
    const { rows } = await sql`SELECT * FROM categories ORDER BY name`
    return { success: true, categories: rows }
  } catch (error) {
    return { success: false, error }
  }
}

export async function createCategory(category: Omit<Category, 'id' | 'created_at'>) {
  try {
    const { rows } = await sql`
      INSERT INTO categories (name, slug, icon, image_url)
      VALUES (${category.name}, ${category.slug}, ${category.icon}, ${category.image_url})
      RETURNING *
    `
    return { success: true, category: rows[0] }
  } catch (error) {
    return { success: false, error }
  }
}

export async function updateCategory(id: number, category: Partial<Category>) {
  try {
    const { rows } = await sql`
      UPDATE categories 
      SET name = COALESCE(${category.name}, name),
          slug = COALESCE(${category.slug}, slug),
          icon = COALESCE(${category.icon}, icon),
          image_url = COALESCE(${category.image_url}, image_url)
      WHERE id = ${id}
      RETURNING *
    `
    return { success: true, category: rows[0] }
  } catch (error) {
    return { success: false, error }
  }
}

export async function deleteCategory(id: number) {
  try {
    await sql`DELETE FROM categories WHERE id = ${id}`
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

// Orders
export async function getOrders(limit = 50) {
  try {
    const { rows } = await sql`
      SELECT o.*, 
             COUNT(oi.id) as item_count,
             ARRAY_AGG(p.name) as product_names
      FROM orders o 
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      GROUP BY o.id
      ORDER BY o.created_at DESC 
      LIMIT ${limit}
    `
    return { success: true, orders: rows }
  } catch (error) {
    return { success: false, error }
  }
}

export async function updateOrderStatus(id: number, status: string) {
  try {
    const { rows } = await sql`
      UPDATE orders SET status = ${status} WHERE id = ${id} RETURNING *
    `
    return { success: true, order: rows[0] }
  } catch (error) {
    return { success: false, error }
  }
}