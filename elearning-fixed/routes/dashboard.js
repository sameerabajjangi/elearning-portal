const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, (req, res) => {
  try {
    const userId = req.session.user.id;
    const role = req.session.user.role;
    let data = {};
    if (role === 'student') {
      const enrollments = db.prepare(`SELECT e.*, c.title, c.thumbnail, c.slug, u.name AS instructor_name, e.progress
        FROM enrollments e JOIN courses c ON e.course_id = c.id
        JOIN users u ON c.instructor_id = u.id WHERE e.user_id = ?`).all(userId);
      data = { enrollments };
    } else if (role === 'instructor') {
      const myCourses = db.prepare('SELECT * FROM courses WHERE instructor_id = ? ORDER BY created_at DESC').all(userId);
      const totalStudents = db.prepare('SELECT SUM(total_students) AS total FROM courses WHERE instructor_id = ?').get(userId);
      data = { myCourses, totalStudents: totalStudents.total || 0 };
    }
    const chartData = db.prepare(`SELECT strftime('%m', enrolled_at) AS month, COUNT(*) AS count FROM enrollments GROUP BY month ORDER BY month`).all();
    res.render('dashboard', { title: 'Dashboard', user: req.session.user, ...data, chartData: JSON.stringify(chartData) });
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Dashboard error' });
  }
});

module.exports = router;
