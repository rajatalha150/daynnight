-- Update existing orders table to add payment fields
-- Run this if you have an existing database

-- Add new columns to orders table
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS subtotal DECIMAL(10,2),
ADD COLUMN IF NOT EXISTS tax_amount DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS shipping_amount DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS payment_intent_id VARCHAR(255),
ADD COLUMN IF NOT EXISTS stripe_payment_id VARCHAR(255);

-- Update existing orders to have subtotal equal to total_amount
UPDATE orders 
SET subtotal = total_amount 
WHERE subtotal IS NULL;

-- Make subtotal NOT NULL after updating
ALTER TABLE orders 
ALTER COLUMN subtotal SET NOT NULL;

-- Add indexes for payment fields
CREATE INDEX IF NOT EXISTS idx_orders_payment_intent ON orders(payment_intent_id);
CREATE INDEX IF NOT EXISTS idx_orders_stripe_payment ON orders(stripe_payment_id);

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO daynnight;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO daynnight;