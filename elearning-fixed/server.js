const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'elearn_secret_key_123',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

app.use('/auth', require('./routes/auth'));
app.use('/courses', require('./routes/courses'));
app.use('/dashboard', require('./routes/dashboard'));
app.use('/admin', require('./routes/admin'));

app.get('/', (req, res) => {
  try {
    const db = require('./config/database');
    const featuredCourses = db.prepare(`SELECT c.*, u.name AS instructor_name, cat.name AS category_name
      FROM courses c JOIN users u ON c.instructor_id = u.id
      LEFT JOIN categories cat ON c.category_id = cat.id
      WHERE c.is_published = 1 ORDER BY c.total_students DESC LIMIT 6`).all();
    const categories = db.prepare('SELECT * FROM categories').all();
    const totalCourses = db.prepare('SELECT COUNT(*) AS count FROM courses WHERE is_published = 1').get().count;
    const totalStudents = db.prepare('SELECT COUNT(*) AS count FROM users WHERE role = "student"').get().count;
    res.render('home', { title: 'E-Learn Portal', featuredCourses, categories, totalCourses, totalStudents });
  } catch (err) {
    console.error(err);
    res.render('home', { title: 'E-Learn Portal', featuredCourses: [], categories: [], totalCourses: 0, totalStudents: 0 });
  }
});

app.use((req, res) => res.status(404).render('error', { message: 'Page not found' }));

// Init DB first, then start server
const { initDb } = require('./config/database');
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ E-Learn Portal running at http://localhost:${PORT}`);
    console.log(`🔐 Admin login: admin@elearning.com / Admin@123`);
  });
}).catch(err => {
  console.error('❌ Failed to init database:', err);
  process.exit(1);
});
