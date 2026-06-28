// Middleware: Check if user is logged in
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  req.flash('error', 'Please login to continue');
  res.redirect('/auth/login');
};

// Middleware: Check if user is admin
const isAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  res.status(403).render('error', { message: 'Access denied. Admins only.' });
};

// Middleware: Check if user is instructor or admin
const isInstructor = (req, res, next) => {
  if (req.session && req.session.user &&
      (req.session.user.role === 'instructor' || req.session.user.role === 'admin')) {
    return next();
  }
  res.status(403).render('error', { message: 'Access denied. Instructors only.' });
};

// Middleware: Redirect if already logged in
const isGuest = (req, res, next) => {
  if (req.session && req.session.user) {
    return res.redirect('/dashboard');
  }
  next();
};

module.exports = { isAuthenticated, isAdmin, isInstructor, isGuest };
