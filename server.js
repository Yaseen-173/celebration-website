require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const connectDB = require('./config/db');

// Initialize Express App
const app = express();

// Connect Database
connectDB();

// View Engine Setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session Middleware for Admin Auth
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'celebration_secret_key_2026',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  })
);

// Global view variables (e.g. session check for navbar)
app.use((req, res, next) => {
  res.locals.isAdmin = req.session && req.session.isAdmin ? true : false;
  next();
});

// Routes
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/', publicRoutes);
app.use('/admin', adminRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).render('public/no-celebration', {
    title: '404 - Page Not Found'
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🎉 Celebration Website is running on port ${PORT}`);
  console.log(`🌐 Public URL: http://localhost:${PORT}`);
  console.log(`🔐 Admin URL:  http://localhost:${PORT}/admin/login`);
  console.log(`=================================================`);
});
