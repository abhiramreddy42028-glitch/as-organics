const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../grocery.db');

let db;

async function getDb() {
  if (db) return db;
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      list_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      category TEXT DEFAULT 'General',
      quantity INTEGER DEFAULT 1,
      unit TEXT DEFAULT '',
      bought INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT (datetime('now')),
      FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT DEFAULT 'General',
      unit TEXT DEFAULT 'pcs',
      default_qty INTEGER DEFAULT 1,
      price REAL DEFAULT 0,
      image_url TEXT DEFAULT '',
      created_at DATETIME DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `);

  // Seed default admin (username: admin, password: admin123)
  const existing = get('SELECT id FROM admins WHERE username = ?', ['admin']);
  if (!existing) {
    db.run("INSERT INTO admins (username, password) VALUES ('admin', 'admin123')");
  }
  
  // Seed new admin (abhi1234 / abhi1212@)
  const existing2 = get('SELECT id FROM admins WHERE username = ?', ['abhi1234']);
  if (!existing2) {
    db.run("INSERT INTO admins (username, password) VALUES ('abhi1234', 'abhi1212@')");
  }

  // Seed default products if empty
  const count = get('SELECT COUNT(*) as c FROM products');
  if (!count || count.c === 0) {
    const defaults = [
      ['Apple','Fruits & Vegetables','kg',1,180,'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300&q=80'],
      ['Banana','Fruits & Vegetables','pcs',6,40,'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80'],
      ['Mango','Fruits & Vegetables','pcs',4,120,'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300&q=80'],
      ['Tomato','Fruits & Vegetables','kg',1,60,'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&q=80'],
      ['Spinach','Fruits & Vegetables','bunch',1,30,'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&q=80'],
      ['Carrot','Fruits & Vegetables','kg',1,55,'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&q=80'],
      ['Onion','Fruits & Vegetables','kg',1,40,'https://images.unsplash.com/photo-1508747703725-719777637510?w=300&q=80'],
      ['Potato','Fruits & Vegetables','kg',2,35,'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&q=80'],
      ['Whole Milk','Dairy','L',2,65,'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&q=80'],
      ['Butter','Dairy','pcs',1,55,'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&q=80'],
      ['Cheddar Cheese','Dairy','g',200,220,'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=300&q=80'],
      ['Eggs','Dairy','dozen',1,90,'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&q=80'],
      ['Chicken Breast','Meat & Seafood','kg',1,320,'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&q=80'],
      ['Salmon Fillet','Meat & Seafood','kg',1,850,'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&q=80'],
      ['Ground Beef','Meat & Seafood','kg',1,480,'https://images.unsplash.com/photo-1588347818036-c4e1f4a5c9e3?w=300&q=80'],
      ['Tuna Can','Meat & Seafood','pcs',2,120,'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&q=80'],
      ['Sourdough Bread','Bakery','loaf',1,180,'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=300&q=80'],
      ['Croissant','Bakery','pcs',4,160,'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&q=80'],
      ['Orange Juice','Beverages','L',1,120,'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&q=80'],
      ['Green Tea','Beverages','box',1,250,'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80'],
      ['Coffee Beans','Beverages','g',250,550,'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&q=80'],
      ['Almonds','Snacks','g',200,380,'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300&q=80'],
      ['Dark Chocolate','Snacks','pcs',2,180,'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300&q=80'],
      ['Granola Bar','Snacks','pcs',4,240,'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80'],
      ['Frozen Peas','Frozen','g',500,110,'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=300&q=80'],
      ['Ice Cream','Frozen','pcs',1,280,'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&q=80'],
      ['Dish Soap','Household','pcs',1,95,'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=300&q=80'],
      ['Paper Towels','Household','roll',4,220,'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&q=80'],
      ['Shampoo','Personal Care','pcs',1,320,'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&q=80'],
      ['Toothpaste','Personal Care','pcs',1,150,'https://images.unsplash.com/photo-1559591937-abc3f3b9b9e4?w=300&q=80'],
    ];
    defaults.forEach(([name, category, unit, qty, price, image_url]) => {
      db.run('INSERT INTO products (name, category, unit, default_qty, price, image_url) VALUES (?,?,?,?,?,?)',
        [name, category, unit, qty, price, image_url]);
    });
  }

  persist();
  return db;
}

function persist() {
  if (!db) return;
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

// Helper: run a statement and persist
function run(sql, params = []) {
  db.run(sql, params);
  persist();
}

// Helper: get all rows
function all(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

// Helper: get single row
function get(sql, params = []) {
  const rows = all(sql, params);
  return rows[0] || null;
}

// Helper: run insert and return last inserted row
function insert(sql, params = []) {
  db.run(sql, params);
  persist();
  const id = db.exec('SELECT last_insert_rowid() as id')[0].values[0][0];
  return id;
}

module.exports = { getDb, run, all, get, insert };
