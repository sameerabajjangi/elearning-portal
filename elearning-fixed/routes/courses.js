const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { isAuthenticated, isInstructor } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/images/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET /courses
router.get('/', (req, res) => {
  try {
    const { search, category, level } = req.query;
    let query = `SELECT c.*, u.name AS instructor_name, cat.name AS category_name
                 FROM courses c JOIN users u ON c.instructor_id = u.id
                 LEFT JOIN categories cat ON c.category_id = cat.id
                 WHERE c.is_published = 1`;
    const params = [];
    if (search) { query += ' AND (c.title LIKE ? OR c.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
    if (category) { query += ' AND c.category_id = ?'; params.push(category); }
    if (level) { query += ' AND c.level = ?'; params.push(level); }
    query += ' ORDER BY c.created_at DESC';
    const courses = db.prepare(query).all(...params);
    const categories = db.prepare('SELECT * FROM categories').all();
    if (req.headers['x-requested-with'] === 'XMLHttpRequest') return res.json({ courses });
    res.render('courses/index', { title: 'All Courses', courses, categories, search, category, level, user: req.session.user });
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Failed to load courses' });
  }
});

// GET /courses/enroll-form
router.get('/enroll-form', (req, res) => {
  res.render('enroll', { title: 'Enroll Now', user: req.session.user || null });
});

// GET /courses/manage/create
router.get('/manage/create', isInstructor, (req, res) => {
  const categories = db.prepare('SELECT * FROM categories').all();
  res.render('courses/create', { title: 'Create Course', categories, user: req.session.user, error: req.flash('error') });
});

// POST /courses/manage/create
router.post('/manage/create', isInstructor, upload.single('thumbnail'), (req, res) => {
  try {
    const { title, description, price, level, category_id } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
    const thumbnail = req.file ? `/images/${req.file.filename}` : null;
    db.prepare('INSERT INTO courses (title, slug, description, price, level, category_id, instructor_id, thumbnail) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(title, slug, description, price || 0, level, category_id, req.session.user.id, thumbnail);
    res.redirect('/dashboard');
  } catch (err) {
    req.flash('error', 'Failed to create course');
    res.redirect('/courses/manage/create');
  }
});

// GET /courses/:slug
router.get('/:slug', (req, res) => {
  try {
    const course = db.prepare(`SELECT c.*, u.name AS instructor_name, cat.name AS category_name
      FROM courses c JOIN users u ON c.instructor_id = u.id
      LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.slug = ?`).get(req.params.slug);
    if (!course) return res.render('error', { message: 'Course not found' });
    const lessons = db.prepare('SELECT * FROM lessons WHERE course_id = ? ORDER BY order_num').all(course.id);
    const reviews = db.prepare(`SELECT r.*, u.name FROM reviews r JOIN users u ON r.user_id = u.id WHERE r.course_id = ? ORDER BY r.created_at DESC`).all(course.id);
    let isEnrolled = false;
    if (req.session.user) {
      const enroll = db.prepare('SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.user.id, course.id);
      isEnrolled = !!enroll;
    }
    res.render('courses/detail', { title: course.title, course, lessons, reviews, isEnrolled, user: req.session.user });
  } catch (err) {
    res.render('error', { message: 'Failed to load course' });
  }
});

// POST /courses/:id/enroll
router.post('/:id/enroll', isAuthenticated, (req, res) => {
  try {
    db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES (?, ?)').run(req.session.user.id, req.params.id);
    db.prepare('UPDATE courses SET total_students = total_students + 1 WHERE id = ?').run(req.params.id);
    res.redirect(`/courses/${req.body.slug}`);
  } catch (err) {
    res.redirect('/courses');
  }
});

// POST /courses/:id/review
router.post('/:id/review', isAuthenticated, (req, res) => {
  try {
    const { rating, comment, slug } = req.body;
    db.prepare('INSERT OR IGNORE INTO reviews (user_id, course_id, rating, comment) VALUES (?, ?, ?, ?)').run(req.session.user.id, req.params.id, rating, comment);
    const avg = db.prepare('SELECT AVG(rating) AS avg FROM reviews WHERE course_id = ?').get(req.params.id);
    db.prepare('UPDATE courses SET rating = ? WHERE id = ?').run(avg.avg, req.params.id);
    res.redirect(`/courses/${slug}`);
  } catch (err) {
    res.redirect('/courses');
  }
});

module.exports = router;
