require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

const sampleProducts = [
  { "name": "Fattoush Salad", "price": 1105, "stockQty": 15 },
  { "name": "Chicken Caesar Salad", "price": 1020, "stockQty": 12 },
  { "name": "Hummus with Pita Bread", "price": 765, "stockQty": 0 },
  { "name": "Dynamite Chicken with Fries", "price": 1148, "stockQty": 10 },
  { "name": "Chicken Tosser Strips", "price": 1148, "stockQty": 10 },
  { "name": "Chicken Honey Wings with Fries", "price": 1020, "stockQty": 14 },
  { "name": "Mayo Garlic Fries", "price": 510, "stockQty": 20 },
  { "name": "French Fries", "price": 425, "stockQty": 25 },

  { "name": "Arabian Feast Platter (2 Person)", "price": 2848, "stockQty": 8 },
  { "name": "Arabian Feast Platter (4 Person)", "price": 5355, "stockQty": 5 },
  { "name": "Meshwi Platter (2 Persons)", "price": 4675, "stockQty": 6 },
  { "name": "Mandi Platter", "price": 8925, "stockQty": 4 },

  { "name": "Mutton Mandi", "price": 2975, "stockQty": 10 },
  { "name": "Mutton Harara", "price": 2975, "stockQty": 8 },
  { "name": "Mutton Madfoon", "price": 2975, "stockQty": 8 },
  { "name": "Mutton Dasti", "price": 5610, "stockQty": 0 },
  { "name": "Full Spicy Mutton", "price": 46000, "stockQty": 0 },

  { "name": "Chicken Mandi", "price": 1828, "stockQty": 18 },
  { "name": "Chicken Madbee", "price": 1828, "stockQty": 15 },
  { "name": "Chicken Faham (With Rice)", "price": 1828, "stockQty": 12 },

  { "name": "Fish Madbee", "price": 2720, "stockQty": 0 },
  { "name": "Full Grilled Mushka", "price": 3825, "stockQty": 6 },
  { "name": "Full Grilled Mushka (With Rice)", "price": 5100, "stockQty": 5 },

  { "name": "Charcoal Chicken", "price": 1615, "stockQty": 14 },
  { "name": "Chicken Shish Taouk Boti", "price": 1445, "stockQty": 16 },
  { "name": "Mutton Boneless Boti", "price": 2975, "stockQty": 9 },
  { "name": "Mutton Chops", "price": 3230, "stockQty": 7 },
  { "name": "Chicken Faham (No Rice)", "price": 1530, "stockQty": 13 },
  { "name": "Chicken Turkish Kabab", "price": 1275, "stockQty": 20 },
  { "name": "Beef Adana Kabab", "price": 1275, "stockQty": 18 },
  { "name": "Chicken Chops Spicy", "price": 1275, "stockQty": 15 },
  { "name": "Beef Bihari Boti", "price": 1445, "stockQty": 14 },
  { "name": "Malai Boti", "price": 1445, "stockQty": 16 },
  { "name": "Irani Boti", "price": 1360, "stockQty": 12 },

  { "name": "Mix Pide", "price": 1445, "stockQty": 10 },
  { "name": "Chicken Pide", "price": 1445, "stockQty": 10 },
  { "name": "Pepperoni Pide", "price": 1445, "stockQty": 10 },
  { "name": "Chicken Shawarma", "price": 1063, "stockQty": 0 },

  { "name": "Pistachio Kunafa", "price": 1700, "stockQty": 0 },
  { "name": "Chocolate Kunafa", "price": 1148, "stockQty": 12 },
  { "name": "Cream Kunafa", "price": 1148, "stockQty": 12 },

  { "name": "Arabic Bread", "price": 128, "stockQty": 40 },
  { "name": "Pita Bread", "price": 60, "stockQty": 40 },
  { "name": "Puri Paratha", "price": 85, "stockQty": 30 },

  { "name": "Water", "price": 94, "stockQty": 50 },
  { "name": "Soft Drink", "price": 162, "stockQty": 0 }
];

(async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log('✅ Sample products seeded');
  process.exit();
})();
