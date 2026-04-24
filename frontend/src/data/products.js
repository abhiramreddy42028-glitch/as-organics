const products = [
  // Fruits & Vegetables
  { id: 1, name: 'Apple', category: 'Fruits & Vegetables', unit: 'kg', defaultQty: 1 },
  { id: 2, name: 'Banana', category: 'Fruits & Vegetables', unit: 'pcs', defaultQty: 6 },
  { id: 3, name: 'Mango', category: 'Fruits & Vegetables', unit: 'pcs', defaultQty: 4 },
  { id: 4, name: 'Tomato', category: 'Fruits & Vegetables', unit: 'kg', defaultQty: 1 },
  { id: 5, name: 'Spinach', category: 'Fruits & Vegetables', unit: 'bunch', defaultQty: 1 },
  { id: 6, name: 'Carrot', category: 'Fruits & Vegetables', unit: 'kg', defaultQty: 1 },
  { id: 7, name: 'Broccoli', category: 'Fruits & Vegetables', unit: 'pcs', defaultQty: 1 },
  { id: 8, name: 'Onion', category: 'Fruits & Vegetables', unit: 'kg', defaultQty: 1 },
  { id: 9, name: 'Potato', category: 'Fruits & Vegetables', unit: 'kg', defaultQty: 2 },
  { id: 10, name: 'Lemon', category: 'Fruits & Vegetables', unit: 'pcs', defaultQty: 4 },

  // Dairy
  { id: 11, name: 'Whole Milk', category: 'Dairy', unit: 'L', defaultQty: 2 },
  { id: 12, name: 'Butter', category: 'Dairy', unit: 'pcs', defaultQty: 1 },
  { id: 13, name: 'Cheddar Cheese', category: 'Dairy', unit: 'g', defaultQty: 200 },
  { id: 14, name: 'Greek Yogurt', category: 'Dairy', unit: 'pcs', defaultQty: 2 },
  { id: 15, name: 'Eggs', category: 'Dairy', unit: 'dozen', defaultQty: 1 },
  { id: 16, name: 'Cream Cheese', category: 'Dairy', unit: 'pcs', defaultQty: 1 },

  // Meat & Seafood
  { id: 17, name: 'Chicken Breast', category: 'Meat & Seafood', unit: 'kg', defaultQty: 1 },
  { id: 18, name: 'Salmon Fillet', category: 'Meat & Seafood', unit: 'kg', defaultQty: 0.5 },
  { id: 19, name: 'Ground Beef', category: 'Meat & Seafood', unit: 'kg', defaultQty: 0.5 },
  { id: 20, name: 'Shrimp', category: 'Meat & Seafood', unit: 'kg', defaultQty: 0.5 },
  { id: 21, name: 'Tuna Can', category: 'Meat & Seafood', unit: 'pcs', defaultQty: 2 },

  // Bakery
  { id: 22, name: 'Sourdough Bread', category: 'Bakery', unit: 'loaf', defaultQty: 1 },
  { id: 23, name: 'Croissant', category: 'Bakery', unit: 'pcs', defaultQty: 4 },
  { id: 24, name: 'Whole Wheat Bread', category: 'Bakery', unit: 'loaf', defaultQty: 1 },
  { id: 25, name: 'Bagel', category: 'Bakery', unit: 'pcs', defaultQty: 4 },

  // Beverages
  { id: 26, name: 'Orange Juice', category: 'Beverages', unit: 'L', defaultQty: 1 },
  { id: 27, name: 'Green Tea', category: 'Beverages', unit: 'box', defaultQty: 1 },
  { id: 28, name: 'Sparkling Water', category: 'Beverages', unit: 'L', defaultQty: 2 },
  { id: 29, name: 'Coffee Beans', category: 'Beverages', unit: 'g', defaultQty: 250 },
  { id: 30, name: 'Coconut Water', category: 'Beverages', unit: 'pcs', defaultQty: 2 },

  // Snacks
  { id: 31, name: 'Almonds', category: 'Snacks', unit: 'g', defaultQty: 200 },
  { id: 32, name: 'Dark Chocolate', category: 'Snacks', unit: 'pcs', defaultQty: 2 },
  { id: 33, name: 'Granola Bar', category: 'Snacks', unit: 'pcs', defaultQty: 4 },
  { id: 34, name: 'Popcorn', category: 'Snacks', unit: 'pcs', defaultQty: 1 },
  { id: 35, name: 'Mixed Nuts', category: 'Snacks', unit: 'g', defaultQty: 200 },

  // Frozen
  { id: 36, name: 'Frozen Peas', category: 'Frozen', unit: 'g', defaultQty: 500 },
  { id: 37, name: 'Ice Cream', category: 'Frozen', unit: 'pcs', defaultQty: 1 },
  { id: 38, name: 'Frozen Pizza', category: 'Frozen', unit: 'pcs', defaultQty: 1 },

  // Household
  { id: 39, name: 'Dish Soap', category: 'Household', unit: 'pcs', defaultQty: 1 },
  { id: 40, name: 'Paper Towels', category: 'Household', unit: 'roll', defaultQty: 4 },
  { id: 41, name: 'Laundry Detergent', category: 'Household', unit: 'pcs', defaultQty: 1 },

  // Personal Care
  { id: 42, name: 'Shampoo', category: 'Personal Care', unit: 'pcs', defaultQty: 1 },
  { id: 43, name: 'Toothpaste', category: 'Personal Care', unit: 'pcs', defaultQty: 1 },
  { id: 44, name: 'Hand Soap', category: 'Personal Care', unit: 'pcs', defaultQty: 2 },
];

export default products;
