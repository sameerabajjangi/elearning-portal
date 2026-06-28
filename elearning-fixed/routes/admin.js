const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { isAdmin } = require('../middleware/auth');

router.get('/', isAdmin, (req, res) => {
  try {
    const totalUsers = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
    const totalCourses = db.prepare('SELECT COUNT(*) AS count FROM courses').get().count;
    const totalEnrollments = db.prepare('SELECT COUNT(*) AS count FROM enrollments').get().count;
    const recentUsers = db.prepare('SELECT * FROM users ORDER BY created_at DESC LIMIT 8').all();
    const recentCourses = db.prepare(`SELECT c.*, u.name AS instructor_name FROM courses c JOIN users u ON c.instructor_id = u.id ORDER BY c.created_at DESC LIMIT 8`).all();
    const monthlyEnrollments = db.prepare(`SELECT strftime('%m', enrolled_at) AS month, COUNT(*) AS count FROM enrollments GROUP BY month ORDER BY month`).all();
    res.render('admin/dashboard', { title: 'Admin Panel', user: req.session.user, totalUsers, totalCourses, totalEnrollments, recentUsers, recentCourses, chartData: JSON.stringify(monthlyEnrollments) });
  } catch (err) {
    res.render('error', { message: 'Admin error' });
  }
});

router.get('/users', isAdmin, (req, res) => {
  const users = db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
  res.render('admin/users', { title: 'Manage Users', user: req.session.user, users });
});

router.post('/users/:id/toggle-role', isAdmin, (req, res) => {
  db.prepare('UPDATE users SET role = ? WHERE id = ?').run(req.body.role, req.params.id);
  res.redirect('/admin/users');
});

router.post('/users/:id/delete', isAdmin, (req, res) => {
  db.prepare('DELETE FROM users WHERE id = ? AND role != "admin"').run(req.params.id);
  res.redirect('/admin/users');
});

router.get('/courses', isAdmin, (req, res) => {
  const courses = db.prepare(`SELECT c.*, u.name AS instructor_name FROM courses c JOIN users u ON c.instructor_id = u.id ORDER BY c.created_at DESC`).all();
  res.render('admin/courses', { title: 'Manage Courses', user: req.session.user, courses });
});

router.post('/courses/:id/publish', isAdmin, (req, res) => {
  const course = db.prepare('SELECT is_published FROM courses WHERE id = ?').get(req.params.id);
  db.prepare('UPDATE courses SET is_published = ? WHERE id = ?').run(course.is_published ? 0 : 1, req.params.id);
  res.redirect('/admin/courses');
});

router.post('/courses/:id/delete', isAdmin, (req, res) => {
  db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  res.redirect('/admin/courses');
});

module.exports = router;
