const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { isGuest, isAuthenticated } = require('../middleware/auth');

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// GET /auth/register
router.get('/register', isGuest, (req, res) => {
  res.render('auth/register', { title: 'Register', error: req.flash('error'), success: req.flash('success') });
});

// POST /auth/register
router.post('/register', isGuest, (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      req.flash('error', 'All fields are required');
      return res.redirect('/auth/register');
    }
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      req.flash('error', 'Email already registered');
      return res.redirect('/auth/register');
    }
    const hashed = bcrypt.hashSync(password, 10);
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    const userRole = role === 'instructor' ? 'instructor' : 'student';
    db.prepare('INSERT INTO users (name, email, password, role, otp, otp_expires) VALUES (?, ?, ?, ?, ?, ?)')
      .run(name, email, hashed, userRole, otp, otpExpires);
    console.log(`📧 OTP for ${email}: ${otp}`);
    req.session.pendingEmail = email;
    req.session.demoOtp = otp;
    res.redirect('/auth/verify-otp');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Registration failed');
    res.redirect('/auth/register');
  }
});

// GET /auth/verify-otp
router.get('/verify-otp', (req, res) => {
  if (!req.session.pendingEmail) return res.redirect('/auth/register');
  res.render('auth/verify-otp', { title: 'Verify OTP', email: req.session.pendingEmail, otp: req.session.demoOtp, error: req.flash('error') });
});

// POST /auth/verify-otp
router.post('/verify-otp', (req, res) => {
  try {
    const { otp } = req.body;
    const email = req.session.pendingEmail;
    if (!email) return res.redirect('/auth/register');
    const user = db.prepare('SELECT * FROM users WHERE email = ? AND otp = ?').get(email, otp);
    if (!user) {
      req.flash('error', 'Invalid OTP');
      return res.redirect('/auth/verify-otp');
    }
    db.prepare('UPDATE users SET is_verified = 1, otp = NULL WHERE email = ?').run(email);
    delete req.session.pendingEmail;
    delete req.session.demoOtp;
    req.flash('success', 'Email verified! Please login.');
    res.redirect('/auth/login');
  } catch (err) {
    req.flash('error', 'Verification failed');
    res.redirect('/auth/verify-otp');
  }
});

// GET /auth/login
router.get('/login', isGuest, (req, res) => {
  res.render('auth/login', { title: 'Login', error: req.flash('error'), success: req.flash('success') });
});

// POST /auth/login
router.post('/login', isGuest, (req, res) => {
  try {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      req.flash('error', 'Invalid email or password');
      return res.redirect('/auth/login');
    }
    if (!user.is_verified) {
      req.session.pendingEmail = email;
      req.flash('error', 'Please verify your email first');
      return res.redirect('/auth/verify-otp');
    }
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    res.redirect(user.role === 'admin' ? '/admin' : '/dashboard');
  } catch (err) {
    req.flash('error', 'Login failed');
    res.redirect('/auth/login');
  }
});

// GET /auth/logout
router.get('/logout', isAuthenticated, (req, res) => {
  req.session.destroy();
  res.redirect('/auth/login');
});

module.exports = router;
