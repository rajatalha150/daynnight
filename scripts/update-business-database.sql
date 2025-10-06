-- Update database for business logic features
-- Run this if you have an existing database

-- Add new tables for business logic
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

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_inventory_alerts_product_id ON inventory_alerts(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_alerts_active ON inventory_alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_sales_analytics_date ON sales_analytics(date);
CREATE INDEX IF NOT EXISTS idx_sales_analytics_product_date ON sales_analytics(product_id, date);
CREATE INDEX IF NOT EXISTS idx_support_chats_user_id ON support_chats(user_id);
CREATE INDEX IF NOT EXISTS idx_support_chats_status ON support_chats(status);
CREATE INDEX IF NOT EXISTS idx_chat_messages_chat_id ON chat_messages(chat_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at);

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

-- Create triggers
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

-- Insert sample data
INSERT INTO inventory_alerts (product_id, alert_type, threshold_value) VALUES
(4, 'low_stock', 5),
(6, 'low_stock', 3)
ON CONFLICT DO NOTHING;

INSERT INTO sales_analytics (product_id, date, units_sold, revenue, views, cart_adds) VALUES
(1, CURRENT_DATE - INTERVAL '1 day', 3, 269.97, 45, 8),
(2, CURRENT_DATE - INTERVAL '1 day', 5, 124.95, 32, 12),
(3, CURRENT_DATE - INTERVAL '1 day', 2, 159.98, 28, 6),
(1, CURRENT_DATE, 1, 89.99, 23, 4),
(4, CURRENT_DATE, 2, 39.98, 18, 5)
ON CONFLICT (product_id, date) DO NOTHING;

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO daynnight;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO daynnight;