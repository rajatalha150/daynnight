-- Day & Night Inc. Database Setup Script
-- Run this script on your PostgreSQL server

-- Create database and user
CREATE DATABASE daynnight_db;
CREATE USER daynnight WITH PASSWORD 'daynnight123';
GRANT ALL PRIVILEGES ON DATABASE daynnight_db TO daynnight;

-- Connect to the database
\c daynnight_db;

-- Grant schema permissions
GRANT ALL ON SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO daynnight;

-- Create tables
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  zip_code VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  icon VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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
  stock_quantity INTEGER DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  weight DECIMAL(8,2),
  dimensions VARCHAR(100),
  tags TEXT[],
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS product_images (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text VARCHAR(255),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS product_variants (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  value VARCHAR(100) NOT NULL,
  price_modifier DECIMAL(10,2) DEFAULT 0,
  stock_quantity INTEGER DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  shipping_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address JSONB,
  billing_address JSONB,
  payment_method VARCHAR(50),
  payment_status VARCHAR(50) DEFAULT 'pending',
  payment_intent_id VARCHAR(255),
  stripe_payment_id VARCHAR(255),
  tracking_number VARCHAR(100),
  notes TEXT,
  shipped_at TIMESTAMP,
  delivered_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_status_history (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  status VARCHAR(50) NOT NULL,
  notes TEXT,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wishlist (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  product_id INTEGER REFERENCES products(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS product_reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  comment TEXT,
  verified_purchase BOOLEAN DEFAULT false,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(product_id, user_id)
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS recently_viewed (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  product_id INTEGER REFERENCES products(id),
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS inventory_alerts (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  alert_type VARCHAR(50) NOT NULL,
  threshold_value INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sales_analytics (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id),
  date DATE NOT NULL,
  units_sold INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  views INTEGER DEFAULT 0,
  cart_adds INTEGER DEFAULT 0,
  PRIMARY KEY (product_id, date)
);

CREATE TABLE IF NOT EXISTS support_chats (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  session_id VARCHAR(255) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  closed_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  chat_id INTEGER REFERENCES support_chats(id) ON DELETE CASCADE,
  sender_type VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample categories
INSERT INTO categories (name, slug, icon, image_url) VALUES
('Home Essentials', 'home-essentials', 'Home', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'),
('Personal Care', 'personal-care', 'Heart', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop'),
('Kitchen & Dining', 'kitchen-dining', 'ChefHat', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'),
('Electronics', 'electronics', 'Smartphone', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'),
('Health & Wellness', 'health-wellness', 'Shield', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products with enhanced data
INSERT INTO products (name, description, price, original_price, category_id, image_url, rating, reviews_count, stock_quantity, sku, weight, dimensions, tags, featured) VALUES
('Premium Coffee Maker', 'Professional grade coffee maker with programmable features, 12-cup capacity, auto-shutoff, and thermal carafe. Perfect for coffee enthusiasts who demand quality and convenience.', 89.99, 119.99, 3, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop', 4.8, 124, 15, 'CM-001', 3.2, '12x8x14 inches', ARRAY['coffee', 'kitchen', 'appliance', 'programmable'], true),
('Organic Face Moisturizer', 'Natural ingredients for healthy, glowing skin. Enriched with vitamin E, aloe vera, and jojoba oil. Suitable for all skin types, cruelty-free and paraben-free.', 24.99, null, 2, 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop', 4.9, 89, 32, 'FM-002', 0.15, '2x2x4 inches', ARRAY['skincare', 'organic', 'moisturizer', 'natural'], true),
('Wireless Bluetooth Earbuds', 'High-quality sound with noise cancellation, 8-hour battery life, waterproof IPX7 rating. Includes charging case with additional 24 hours of battery life.', 79.99, 99.99, 4, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop', 4.7, 203, 28, 'BE-003', 0.05, '1x1x0.5 inches', ARRAY['audio', 'wireless', 'bluetooth', 'earbuds'], true),
('Stainless Steel Water Bottle', 'Insulated bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, leak-proof design with wide mouth for easy cleaning. Available in multiple colors.', 19.99, null, 1, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', 4.6, 156, 45, 'WB-004', 0.8, '3x3x10 inches', ARRAY['bottle', 'insulated', 'stainless steel', 'hydration'], false),
('Essential Oil Diffuser', 'Ultrasonic aromatherapy diffuser with LED lights, 300ml capacity, 7 color-changing lights, and multiple timer settings. Whisper-quiet operation for peaceful ambiance.', 34.99, 49.99, 5, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', 4.8, 78, 22, 'ED-005', 1.1, '6x6x8 inches', ARRAY['aromatherapy', 'diffuser', 'wellness', 'led'], false),
('Bamboo Cutting Board Set', 'Eco-friendly bamboo cutting boards in multiple sizes (small, medium, large). Naturally antimicrobial, knife-friendly surface, and sustainable material.', 29.99, null, 3, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', 4.7, 92, 18, 'CB-006', 2.5, '16x12x1 inches', ARRAY['bamboo', 'cutting board', 'kitchen', 'eco-friendly'], false)
ON CONFLICT (sku) DO NOTHING;

-- Insert product images
INSERT INTO product_images (product_id, image_url, alt_text, sort_order) VALUES
(1, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop', 'Premium Coffee Maker - Front View', 0),
(1, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop', 'Premium Coffee Maker - Side View', 1),
(1, 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop', 'Premium Coffee Maker - In Use', 2),
(2, 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop', 'Organic Face Moisturizer - Product Shot', 0),
(2, 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&h=600&fit=crop', 'Organic Face Moisturizer - Ingredients', 1),
(3, 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&h=600&fit=crop', 'Wireless Bluetooth Earbuds - Main', 0),
(3, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=600&fit=crop', 'Wireless Bluetooth Earbuds - Case', 1),
(4, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=600&fit=crop', 'Stainless Steel Water Bottle - Blue', 0),
(4, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&h=600&fit=crop', 'Stainless Steel Water Bottle - Black', 1),
(5, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop', 'Essential Oil Diffuser - White', 0),
(6, 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop', 'Bamboo Cutting Board Set - Complete', 0)
ON CONFLICT DO NOTHING;

-- Insert product variants
INSERT INTO product_variants (product_id, name, value, price_modifier, stock_quantity, sku) VALUES
(4, 'Color', 'Blue', 0, 20, 'WB-004-BLU'),
(4, 'Color', 'Black', 0, 15, 'WB-004-BLK'),
(4, 'Color', 'Red', 2.00, 10, 'WB-004-RED'),
(5, 'Color', 'White', 0, 12, 'ED-005-WHT'),
(5, 'Color', 'Wood Grain', 5.00, 10, 'ED-005-WOD'),
(6, 'Size', 'Small (8x6)', -5.00, 8, 'CB-006-SM'),
(6, 'Size', 'Medium (12x8)', 0, 6, 'CB-006-MD'),
(6, 'Size', 'Large (16x12)', 0, 4, 'CB-006-LG')
ON CONFLICT (sku) DO NOTHING;

-- Insert sample admin user (password: admin123)
INSERT INTO users (email, password_hash, first_name, last_name, phone, address, city, state, zip_code) VALUES
('admin@daynightsupplies.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg9S6O', 'Admin', 'User', '(516) 968-0205', 'Long Island', 'New York', 'NY', '11580')
ON CONFLICT (email) DO NOTHING;

-- Insert sample customer user (password: customer123)
INSERT INTO users (email, password_hash, first_name, last_name, phone, address, city, state, zip_code) VALUES
('customer@example.com', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Doe', '(555) 123-4567', '123 Main St', 'Anytown', 'NY', '12345')
ON CONFLICT (email) DO NOTHING;

-- Update existing products with stock quantities
UPDATE products SET stock_quantity = 25 WHERE stock_quantity = 0;

-- Insert sample order for demonstration
INSERT INTO orders (user_id, order_number, customer_name, customer_email, subtotal, tax_amount, shipping_amount, total_amount, status, shipping_address, payment_method, payment_status) VALUES
(2, 'DN20241201-0001', 'John Doe', 'customer@example.com', 89.99, 7.20, 0.00, 97.19, 'shipped', '{"address": "123 Main St", "city": "Anytown", "state": "NY", "zipCode": "12345"}', 'card', 'completed')
ON CONFLICT (order_number) DO NOTHING;

-- Insert sample order items
INSERT INTO order_items (order_id, product_id, quantity, price)
SELECT o.id, 1, 1, 89.99
FROM orders o WHERE o.order_number = 'DN20241201-0001'
ON CONFLICT DO NOTHING;

-- Insert sample order status history
INSERT INTO order_status_history (order_id, status, notes)
SELECT o.id, 'pending', 'Order created'
FROM orders o WHERE o.order_number = 'DN20241201-0001'
ON CONFLICT DO NOTHING;

INSERT INTO order_status_history (order_id, status, notes)
SELECT o.id, 'processing', 'Order is being processed'
FROM orders o WHERE o.order_number = 'DN20241201-0001'
ON CONFLICT DO NOTHING;

INSERT INTO order_status_history (order_id, status, notes)
SELECT o.id, 'shipped', 'Order has been shipped'
FROM orders o WHERE o.order_number = 'DN20241201-0001'
ON CONFLICT DO NOTHING;

-- Insert sample reviews
INSERT INTO product_reviews (product_id, user_id, rating, title, comment, verified_purchase) VALUES
(1, 2, 5, 'Excellent coffee maker!', 'Makes perfect coffee every morning. The programmable features are very convenient.', true),
(1, 1, 4, 'Good quality', 'Solid build quality, easy to use. Coffee tastes great.', false),
(2, 2, 5, 'Amazing moisturizer', 'My skin feels so soft and hydrated. Love that it''s organic!', true),
(3, 1, 4, 'Great sound quality', 'Clear audio and good battery life. Comfortable to wear.', true),
(4, 2, 5, 'Perfect water bottle', 'Keeps drinks cold all day. No leaks and easy to clean.', true)
ON CONFLICT (product_id, user_id) DO NOTHING;

-- Insert sample newsletter subscribers
INSERT INTO newsletter_subscribers (email) VALUES
('subscriber1@example.com'),
('subscriber2@example.com'),
('newsletter@test.com')
ON CONFLICT (email) DO NOTHING;

-- Insert sample inventory alerts
INSERT INTO inventory_alerts (product_id, alert_type, threshold_value) VALUES
(4, 'low_stock', 5),
(6, 'low_stock', 3)
ON CONFLICT DO NOTHING;

-- Insert sample sales analytics
INSERT INTO sales_analytics (product_id, date, units_sold, revenue, views, cart_adds) VALUES
(1, CURRENT_DATE - INTERVAL '1 day', 3, 269.97, 45, 8),
(2, CURRENT_DATE - INTERVAL '1 day', 5, 124.95, 32, 12),
(3, CURRENT_DATE - INTERVAL '1 day', 2, 159.98, 28, 6),
(1, CURRENT_DATE, 1, 89.99, 23, 4),
(4, CURRENT_DATE, 2, 39.98, 18, 5)
ON CONFLICT (product_id, date) DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_order_status_history_order_id ON order_status_history(order_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_product_id ON wishlist(product_id);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_name ON products USING gin(to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_products_description ON products USING gin(to_tsvector('english', description));
CREATE INDEX IF NOT EXISTS idx_products_tags ON products USING gin(tags);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_stock ON products(stock_quantity);
CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_variants_product_id ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_user_id ON product_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_rating ON product_reviews(rating);
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_user_id ON recently_viewed(user_id);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_product_id ON recently_viewed(product_id);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_time ON recently_viewed(viewed_at);
CREATE INDEX IF NOT EXISTS idx_inventory_alerts_product_id ON inventory_alerts(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_alerts_active ON inventory_alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_sales_analytics_date ON sales_analytics(date);
CREATE INDEX IF NOT EXISTS idx_sales_analytics_product_date ON sales_analytics(product_id, date);
CREATE INDEX IF NOT EXISTS idx_support_chats_user_id ON support_chats(user_id);
CREATE INDEX IF NOT EXISTS idx_support_chats_status ON support_chats(status);
CREATE INDEX IF NOT EXISTS idx_chat_messages_chat_id ON chat_messages(chat_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at);

-- Create function to generate order number
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLAR
    order_num TEXT;
BEGIN
    order_num := 'DN' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('orders_id_seq')::TEXT, 4, '0');
    RETURN order_num;
END;
$$ LANGUAGE plpgsql;

-- Create function to update product stock after order
CREATE OR REPLACE FUNCTION update_product_stock()
RETURNS TRIGGER AS $$
BEGIN
    -- Decrease stock when order item is inserted
    IF TG_OP = 'INSERT' THEN
        UPDATE products 
        SET stock_quantity = GREATEST(0, stock_quantity - NEW.quantity)
        WHERE id = NEW.product_id;
        RETURN NEW;
    END IF;
    
    -- Restore stock when order item is deleted
    IF TG_OP = 'DELETE' THEN
        UPDATE products 
        SET stock_quantity = stock_quantity + OLD.quantity
        WHERE id = OLD.product_id;
        RETURN OLD;
    END IF;
    
    RETURN NULL;
$$ LANGUAGE plpgsql;

-- Create function to log order status changes
CREATE OR REPLACE FUNCTION log_order_status_change()
RETURNS TRIGGER AS $$
BEGIN
    -- Log status change when order status is updated
    IF TG_OP = 'UPDATE' AND OLD.status != NEW.status THEN
        INSERT INTO order_status_history (order_id, status, notes)
        VALUES (NEW.id, NEW.status, 'Status changed from ' || OLD.status || ' to ' || NEW.status);
        
        -- Update timestamps based on status
        IF NEW.status = 'shipped' AND OLD.status != 'shipped' THEN
            NEW.shipped_at = CURRENT_TIMESTAMP;
        END IF;
        
        IF NEW.status = 'delivered' AND OLD.status != 'delivered' THEN
            NEW.delivered_at = CURRENT_TIMESTAMP;
        END IF;
        
        NEW.updated_at = CURRENT_TIMESTAMP;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create function to set order number on insert
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number = generate_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
DROP TRIGGER IF EXISTS trigger_update_stock ON order_items;
CREATE TRIGGER trigger_update_stock
    AFTER INSERT OR DELETE ON order_items
    FOR EACH ROW
    EXECUTE FUNCTION update_product_stock();

DROP TRIGGER IF EXISTS trigger_set_order_number ON orders;
CREATE TRIGGER trigger_set_order_number
    BEFORE INSERT ON orders
    FOR EACH ROW
    EXECUTE FUNCTION set_order_number();

DROP TRIGGER IF EXISTS trigger_log_status_change ON orders;
CREATE TRIGGER trigger_log_status_change
    BEFORE UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION log_order_status_change();

DROP TRIGGER IF EXISTS trigger_update_rating ON product_reviews;
CREATE TRIGGER trigger_update_rating
    AFTER INSERT OR UPDATE OR DELETE ON product_reviews
    FOR EACH ROW
    EXECUTE FUNCTION update_product_rating();

DROP TRIGGER IF EXISTS trigger_track_viewed ON recently_viewed;
CREATE TRIGGER trigger_track_viewed
    BEFORE INSERT ON recently_viewed
    FOR EACH ROW
    EXECUTE FUNCTION track_recently_viewed();

DROP TRIGGER IF EXISTS trigger_inventory_alerts ON products;
CREATE TRIGGER trigger_inventory_alerts
    AFTER UPDATE ON products
    FOR EACH ROW
    EXECUTE FUNCTION check_inventory_alerts();

DROP TRIGGER IF EXISTS trigger_sales_analytics ON order_items;
CREATE TRIGGER trigger_sales_analytics
    AFTER INSERT ON order_items
    FOR EACH ROW
    EXECUTE FUNCTION update_sales_analytics();

-- Create function to check low stock
CREATE OR REPLACE FUNCTION get_low_stock_products(threshold INTEGER DEFAULT 5)
RETURNS TABLE(
    product_id INTEGER,
    product_name VARCHAR(255),
    current_stock INTEGER,
    sku VARCHAR(100)
) AS $$
BEGIN
    RETURN QUERY
    SELECT p.id, p.name, p.stock_quantity, p.sku
    FROM products p
    WHERE p.stock_quantity <= threshold
    ORDER BY p.stock_quantity ASC, p.name ASC;
END;
$$ LANGUAGE plpgsql;

-- Create function to update product ratings
CREATE OR REPLACE FUNCTION update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
    -- Update product rating and review count when review is added/updated/deleted
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        UPDATE products 
        SET 
            rating = (SELECT ROUND(AVG(rating)::numeric, 2) FROM product_reviews WHERE product_id = NEW.product_id),
            reviews_count = (SELECT COUNT(*) FROM product_reviews WHERE product_id = NEW.product_id)
        WHERE id = NEW.product_id;
        RETURN NEW;
    END IF;
    
    IF TG_OP = 'DELETE' THEN
        UPDATE products 
        SET 
            rating = COALESCE((SELECT ROUND(AVG(rating)::numeric, 2) FROM product_reviews WHERE product_id = OLD.product_id), 0),
            reviews_count = (SELECT COUNT(*) FROM product_reviews WHERE product_id = OLD.product_id)
        WHERE id = OLD.product_id;
        RETURN OLD;
    END IF;
    
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create function to track recently viewed products
CREATE OR REPLACE FUNCTION track_recently_viewed()
RETURNS TRIGGER AS $$
BEGIN
    -- Update viewed_at if record exists, otherwise insert new record
    INSERT INTO recently_viewed (user_id, product_id, viewed_at)
    VALUES (NEW.user_id, NEW.product_id, CURRENT_TIMESTAMP)
    ON CONFLICT (user_id, product_id)
    DO UPDATE SET viewed_at = CURRENT_TIMESTAMP;
    
    -- Keep only last 20 viewed products per user
    DELETE FROM recently_viewed 
    WHERE user_id = NEW.user_id 
    AND id NOT IN (
        SELECT id FROM recently_viewed 
        WHERE user_id = NEW.user_id 
        ORDER BY viewed_at DESC 
        LIMIT 20
    );
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create function to check inventory alerts
CREATE OR REPLACE FUNCTION check_inventory_alerts()
RETURNS TRIGGER AS $$
BEGIN
    -- Check for low stock alerts
    IF NEW.stock_quantity <= 5 AND OLD.stock_quantity > 5 THEN
        INSERT INTO inventory_alerts (product_id, alert_type, threshold_value)
        VALUES (NEW.id, 'low_stock', NEW.stock_quantity)
        ON CONFLICT DO NOTHING;
    END IF;
    
    -- Check for out of stock alerts
    IF NEW.stock_quantity = 0 AND OLD.stock_quantity > 0 THEN
        INSERT INTO inventory_alerts (product_id, alert_type, threshold_value)
        VALUES (NEW.id, 'out_of_stock', 0)
        ON CONFLICT DO NOTHING;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create function to update sales analytics
CREATE OR REPLACE FUNCTION update_sales_analytics()
RETURNS TRIGGER AS $$
BEGIN
    -- Update sales data when order is completed
    IF TG_OP = 'INSERT' THEN
        INSERT INTO sales_analytics (product_id, date, units_sold, revenue)
        VALUES (NEW.product_id, CURRENT_DATE, NEW.quantity, NEW.price * NEW.quantity)
        ON CONFLICT (product_id, date)
        DO UPDATE SET 
            units_sold = sales_analytics.units_sold + NEW.quantity,
            revenue = sales_analytics.revenue + (NEW.price * NEW.quantity);
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create function to get low stock products
CREATE OR REPLACE FUNCTION get_low_stock_alerts()
RETURNS TABLE(
    product_id INTEGER,
    product_name VARCHAR(255),
    current_stock INTEGER,
    sku VARCHAR(100),
    alert_created TIMESTAMP
) AS $$
BEGIN
    RETURN QUERY
    SELECT p.id, p.name, p.stock_quantity, p.sku, ia.created_at
    FROM products p
    JOIN inventory_alerts ia ON p.id = ia.product_id
    WHERE ia.is_active = true
    AND ia.alert_type IN ('low_stock', 'out_of_stock')
    ORDER BY ia.created_at DESC;
END;
$$ LANGUAGE plpgsql;

-- Insert sample support chat
INSERT INTO support_chats (user_id, session_id, status) VALUES
(2, 'chat_' || EXTRACT(EPOCH FROM NOW())::TEXT, 'active')
ON CONFLICT (session_id) DO NOTHING;

-- Insert sample chat messages
INSERT INTO chat_messages (chat_id, sender_type, message)
SELECT sc.id, 'user', 'Hi, I need help with my order'
FROM support_chats sc WHERE sc.session_id LIKE 'chat_%'
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO chat_messages (chat_id, sender_type, message)
SELECT sc.id, 'support', 'Hello! I''d be happy to help you with your order. Can you provide your order number?'
FROM support_chats sc WHERE sc.session_id LIKE 'chat_%'
LIMIT 1
ON CONFLICT DO NOTHING;

-- Grant permissions on all tables
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO daynnight;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO daynnight;