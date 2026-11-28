
// ASSIGNMENT 2: MongoDB Equivalent

use("assignment2");

// Clear existing collection for repeatable results
db.products.drop();

// Insert five products
db.products.insertMany([
    {
        name: "Clean Code",
        category: "book",
        price: 499.00,
        attributes: {
            author: "Robert C. Martin",
            pages: 464
        }
    },
    {
        name: "Dell Inspiron 15",
        category: "laptop",
        price: 65999.00,
        attributes: {
            ram_gb: 16,
            cpu: "Intel Core i5",
            storage_gb: 512
        }
    },
    {
        name: "Wireless Mouse",
        category: "accessory",
        price: 799.00,
        attributes: {
            color: "black",
            wireless: true,
            dpi: 1600
        }
    },
    {
        name: "Samsung Galaxy A55",
        category: "smartphone",
        price: 32999.00,
        attributes: {
            ram_gb: 8,
            storage_gb: 128,
            color: "blue"
        }
    },
    {
        name: "Bluetooth Headphones",
        category: "audio",
        price: 2499.00,
        attributes: {
            wireless: true,
            color: "black",
            battery_hours: 30
        }
    }
]);

// Display all products
db.products.find();

// Find laptops with at least 16GB RAM
db.products.find({
    category: "laptop",
    "attributes.ram_gb": { $gte: 16 }
});

// Find wireless products
db.products.find({
    "attributes.wireless": true
});

// Find products having a color attribute
db.products.find({
    "attributes.color": { $exists: true }
});

// Update wireless mouse with discount
db.products.updateOne(
    { name: "Wireless Mouse" },
    { $set: { "attributes.discount_pct": 10 } }
);

// Verify update
db.products.find({
    name: "Wireless Mouse"
});

// Create MongoDB index
db.products.createIndex({
    "attributes.wireless": 1
});

// Explain indexed query
db.products.find({
    "attributes.wireless": true
}).explain("executionStats");
