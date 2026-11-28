
-- ASSIGNMENT 2: PostgreSQL JSONB

-- Task 1: Create products table
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);

-- Task 2: Insert five products
INSERT INTO products (name, category, price, attributes)
VALUES
('Clean Code', 'book', 499.00,
 '{"author":"Robert C. Martin","pages":464}'),

('Dell Inspiron 15', 'laptop', 65999.00,
 '{"ram_gb":16,"cpu":"Intel Core i5","storage_gb":512}'),

('Wireless Mouse', 'accessory', 799.00,
 '{"color":"black","wireless":true,"dpi":1600}'),

('Samsung Galaxy A55', 'smartphone', 32999.00,
 '{"ram_gb":8,"storage_gb":128,"color":"blue"}'),

('Bluetooth Headphones', 'audio', 2499.00,
 '{"wireless":true,"color":"black","battery_hours":30}');

-- Display all products
SELECT * FROM products;

-- Task 3A: Extract JSONB values using ->
SELECT name, attributes -> 'author' AS author
FROM products
WHERE category = 'book';

-- Task 3B: Extract text using ->>
SELECT name, attributes ->> 'cpu' AS cpu
FROM products
WHERE category = 'laptop';

-- Task 3C: Find laptops with at least 16GB RAM
SELECT name, attributes ->> 'cpu' AS cpu
FROM products
WHERE category = 'laptop'
AND (attributes ->> 'ram_gb')::int >= 16;

-- Task 3D: JSONB containment using @>
SELECT name
FROM products
WHERE attributes @> '{"wireless":true}';

-- Task 3E: Check key existence using ?
SELECT name
FROM products
WHERE attributes ? 'color';

-- Task 4: Update JSONB without ALTER TABLE
UPDATE products
SET attributes = attributes || '{"discount_pct":10}'
WHERE name = 'Wireless Mouse';

-- Verify updated product
SELECT name, attributes
FROM products
WHERE name = 'Wireless Mouse';

-- Task 5: Analyze performance before indexing
EXPLAIN (ANALYZE, BUFFERS)
SELECT name
FROM products
WHERE attributes @> '{"wireless":true}';

-- Create GIN index
CREATE INDEX idx_products_attributes
ON products USING GIN (attributes);

-- Analyze performance after indexing
EXPLAIN (ANALYZE, BUFFERS)
SELECT name
FROM products
WHERE attributes @> '{"wireless":true}';
