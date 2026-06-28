const path = require('path');
const fs = require('fs');

// Ensure data directory exists
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const dbPath = path.join(dataDir, 'elearning.db');

// Use sql.js with file persistence
const initSqlJs = require('sql.js');

let db = null;

function saveDb() {
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

function initDb() {
  return initSqlJs().then(SQL => {
    // Load existing DB file if it exists
    if (fs.existsSync(dbPath)) {
      const fileBuffer = fs.readFileSync(dbPath);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
    }

    // Helper: wrap sql.js to look like better-sqlite3
    db.pragma = function(sql) {
      db.run('PRAGMA ' + sql);
    };

    db.pragma('foreign_keys = ON');

    // Create tables
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'student',
        avatar TEXT,
        is_verified INTEGER DEFAULT 0,
        otp TEXT,
        otp_expires TEXT,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT,
        thumbnail TEXT,
        price REAL DEFAULT 0,
        level TEXT DEFAULT 'beginner',
        category_id INTEGER,
        instructor_id INTEGER NOT NULL,
        is_published INTEGER DEFAULT 0,
        total_students INTEGER DEFAULT 0,
        rating REAL DEFAULT 0,
        created_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (category_id) REFERENCES categories(id),
        FOREIGN KEY (instructor_id) REFERENCES users(id)
      );

      CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        course_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        content TEXT,
        video_url TEXT,
        duration INTEGER DEFAULT 0,
        order_num INTEGER DEFAULT 1,
        is_free INTEGER DEFAULT 0,
        created_at TEXT DEFAULT (datetime('now')),
        FOREIGN KEY (course_id) REFERENCES courses(id)
      );

      CREATE TABLE IF NOT EXISTS enrollments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        course_id INTEGER NOT NULL,
        enrolled_at TEXT DEFAULT (datetime('now')),
        progress INTEGER DEFAULT 0,
        UNIQUE(user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (course_id) REFERENCES courses(id)
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        course_id INTEGER NOT NULL,
        rating INTEGER,
        comment TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        UNIQUE(user_id, course_id),
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (course_id) REFERENCES courses(id)
      );
    `);

    // Seed categories
    const catCount = dbGet('SELECT COUNT(*) as count FROM categories');
    if (!catCount || catCount.count === 0) {
      dbRun('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)', ['Web Development', 'web-development', 'HTML, CSS, JavaScript']);
      dbRun('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)', ['Data Science', 'data-science', 'Python, ML, Data Analysis']);
      dbRun('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)', ['Mobile Development', 'mobile-development', 'iOS, Android, React Native']);
      dbRun('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)', ['Design', 'design', 'UI/UX, Graphic Design']);
      dbRun('INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)', ['Business', 'business', 'Marketing, Finance']);
    }

    // Seed admin
    const adminExists = dbGet('SELECT id FROM users WHERE email = ?', ['admin@elearning.com']);
    if (!adminExists) {
      const bcrypt = require('bcryptjs');
      const hashed = bcrypt.hashSync('Admin@123', 10);
      dbRun('INSERT INTO users (name, email, password, role, is_verified) VALUES (?, ?, ?, ?, ?)',
        ['Admin', 'admin@elearning.com', hashed, 'admin', 1]);
      console.log('✅ Admin user created: admin@elearning.com / Admin@123');
    }

    // Seed sample instructor
    const instrExists = dbGet('SELECT id FROM users WHERE email = ?', ['instructor@elearning.com']);
    if (!instrExists) {
      const bcrypt = require('bcryptjs');
      const hashed = bcrypt.hashSync('Instr@123', 10);
      dbRun('INSERT INTO users (name, email, password, role, is_verified) VALUES (?, ?, ?, ?, ?)',
        ['Ravi Kumar', 'instructor@elearning.com', hashed, 'instructor', 1]);
      console.log('✅ Instructor created: instructor@elearning.com / Instr@123');
    }

    // Seed sample courses
    const courseCount = dbGet('SELECT COUNT(*) as count FROM courses');
    if (!courseCount || courseCount.count === 0) {
      const instr = dbGet('SELECT id FROM users WHERE email = ?', ['instructor@elearning.com']);
      const instrId = instr ? instr.id : 1;

      const cat1 = dbGet('SELECT id FROM categories WHERE slug = ?', ['web-development']);
      const cat2 = dbGet('SELECT id FROM categories WHERE slug = ?', ['data-science']);
      const cat3 = dbGet('SELECT id FROM categories WHERE slug = ?', ['mobile-development']);
      const cat4 = dbGet('SELECT id FROM categories WHERE slug = ?', ['design']);

      const sampleCourses = [
        {
          title: 'Complete HTML & CSS Bootcamp',
          slug: 'complete-html-css-bootcamp',
          description: 'Learn HTML5 and CSS3 from scratch. Build beautiful, responsive websites. Covers Flexbox, Grid, animations and modern web design techniques.',
          price: 499,
          level: 'beginner',
          category_id: cat1 ? cat1.id : 1,
          total_students: 245,
          rating: 4.8
        },
        {
          title: 'JavaScript: Zero to Hero',
          slug: 'javascript-zero-to-hero',
          description: 'Master JavaScript from basics to advanced. Covers ES6+, DOM manipulation, async/await, APIs and building real projects.',
          price: 699,
          level: 'beginner',
          category_id: cat1 ? cat1.id : 1,
          total_students: 312,
          rating: 4.9
        },
        {
          title: 'Python for Data Science',
          slug: 'python-for-data-science',
          description: 'Learn Python, pandas, NumPy, Matplotlib and Seaborn. Analyze real datasets and build data visualizations from scratch.',
          price: 799,
          level: 'intermediate',
          category_id: cat2 ? cat2.id : 2,
          total_students: 189,
          rating: 4.7
        },
        {
          title: 'Machine Learning with Python',
          slug: 'machine-learning-with-python',
          description: 'Understand core ML algorithms — linear regression, decision trees, clustering, neural networks. Build and deploy ML models.',
          price: 999,
          level: 'advanced',
          category_id: cat2 ? cat2.id : 2,
          total_students: 134,
          rating: 4.6
        },
        {
          title: 'React Native Mobile App Development',
          slug: 'react-native-mobile-app-development',
          description: 'Build cross-platform iOS and Android apps using React Native. Covers navigation, state management, APIs and app deployment.',
          price: 899,
          level: 'intermediate',
          category_id: cat3 ? cat3.id : 3,
          total_students: 98,
          rating: 4.5
        },
        {
          title: 'UI/UX Design Fundamentals',
          slug: 'ui-ux-design-fundamentals',
          description: 'Learn the principles of good UI/UX design. Covers wireframing, prototyping, Figma, user research and design thinking.',
          price: 599,
          level: 'beginner',
          category_id: cat4 ? cat4.id : 4,
          total_students: 167,
          rating: 4.7
        }
      ];

      for (const course of sampleCourses) {
        dbRun(
          'INSERT INTO courses (title, slug, description, price, level, category_id, instructor_id, is_published, total_students, rating) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)',
          [course.title, course.slug, course.description, course.price, course.level, course.category_id, instrId, course.total_students, course.rating]
        );
      }
      console.log('✅ 6 sample courses added');
    }

    saveDb();
    console.log('✅ Database ready');
    return db;
  });
}

// Helper: run a query with params, save DB
function dbRun(sql, params = []) {
  db.run(sql, params);
  saveDb();
}

// Helper: get one row
function dbGet(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

// Helper: get all rows
function dbAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

// Mimic better-sqlite3 interface: db.prepare(sql).get() / .all() / .run()
function prepare(sql) {
  return {
    get: (...args) => {
      const params = args.flat();
      return dbGet(sql, params);
    },
    all: (...args) => {
      const params = args.flat();
      return dbAll(sql, params);
    },
    run: (...args) => {
      const params = args.flat();
      dbRun(sql, params);
    }
  };
}

function exec(sql) {
  db.run(sql);
  saveDb();
}

module.exports = {
  initDb,
  prepare: (sql) => prepare(sql),
  exec,
  get isReady() { return db !== null; }
};
