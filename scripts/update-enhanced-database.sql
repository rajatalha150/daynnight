-- Update database for enhanced features
-- Run this if you have an existing database

-- Add new tables for enhanced features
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

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_user_id ON product_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_rating ON product_reviews(rating);
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_user_id ON recently_viewed(user_id);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_product_id ON recently_viewed(product_id);
CREATE INDEX IF NOT EXISTS idx_recently_viewed_time ON recently_viewed(viewed_at);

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

-- Create triggers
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

-- Insert sample reviews
INSERT INTO product_reviews (product_id, user_id, rating, title, comment, verified_purchase) VALUES
(1, 2, 5, 'Excellent coffee maker!', 'Makes perfect coffee every morning. The programmable features are very convenient.', true),
(1, 1, 4, 'Good quality', 'Solid build quality, easy to use. Coffee tastes great.', false),
(2, 2, 5, 'Amazing moisturizer', 'My skin feels so soft and hydrated. Love that it''s organic!', true),
(3, 1, 4, 'Great sound quality', 'Clear audio and good battery life. Comfortable to wear.', true),
(4, 2, 5, 'Perfect water bottle', 'Keeps drinks cold all day. No leaks and easy to clean.', true)
ON CONFLICT (product_id, user_id) DO NOTHING;

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO daynnight;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO daynnight;