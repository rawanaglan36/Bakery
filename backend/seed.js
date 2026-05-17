const db = require('./database');

const products = [
  {
    title: 'Artisan Breads',
    category: 'bread',
    description: 'Freshly baked artisan breads crafted with traditional methods and organic sourdough starter. Crisp crust, soft inside.',
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 6.99
  },
  {
    title: 'Sweet Pastries',
    category: 'pastry',
    description: 'Deliciously sweet and flaky pastries made with pure butter. Perfect companions for your morning coffee or afternoon tea.',
    image_url: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 4.50
  },
  {
    title: 'Custom Cakes',
    category: 'cake',
    description: 'Handcrafted custom cakes for your special occasions. Made with premium ingredients and beautifully decorated to your taste.',
    image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 35.00
  },
  {
    title: 'Classic Croissant',
    category: 'pastry',
    description: 'Our signature classic butter croissant. Flaky layers, golden brown, and absolutely irresistible.',
    image_url: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 3.50
  }
];

try {
  const stmt = db.prepare('INSERT INTO products (title, category, description, image_url, price) VALUES (?, ?, ?, ?, ?)');
  
  // Clear existing products to prevent duplicates on multiple runs
  db.exec('DELETE FROM products');
  
  const insertMany = db.transaction((products) => {
    for (const product of products) {
      stmt.run(product.title, product.category, product.description, product.image_url, product.price);
    }
  });

  insertMany(products);
  console.log('Database seeded successfully with bakery products.');
} catch (error) {
  console.error('Error seeding database:', error);
}
